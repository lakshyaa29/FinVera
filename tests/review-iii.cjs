const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const evidence = process.env.FINVERA_TEST_EVIDENCE_DIR || path.resolve(root, 'tmp/review-3-evidence');
const cache = new Map();
function load(file) {
  const absolute = path.resolve(root, file.endsWith('.ts') ? file : file + '.ts');
  if (cache.has(absolute)) return cache.get(absolute);
  const exports = {};
  cache.set(absolute, exports);
  const javascript = ts.transpileModule(fs.readFileSync(absolute, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(javascript, { exports, require: name => name.startsWith('.') ? load(path.resolve(path.dirname(absolute), name)) : require(name), Date, Map, Set, structuredClone, ReadableStream, Response, TextEncoder, TextDecoder, globalThis: {}, setTimeout, console }, { filename: absolute });
  return exports;
}
const results = [];
async function test(name, fn) {
  try { await fn(); results.push({ name, passed: true }); }
  catch (error) { results.push({ name, passed: false, error: error.message }); }
}
(async () => {
  const calc = load('src/lib/calculations');
  await test('Compound reference: 100000 at 12% monthly compounding for one year', () => assert.equal(calc.calculateCompoundInterest(100000, 0, 1, 12).totalValue, 112683));
  await test('SIP zero-return regression: 5000 x 12 = 60000', () => assert.equal(calc.calculateSIP(5000, 1, 0).totalValue, 60000));
  await test('SIP positive return agrees with month-by-month deposits', () => {
    let balance = 0;
    for (let month = 0; month < 120; month++) balance = (balance + 5000) * 1.01;
    assert.equal(calc.calculateSIP(5000, 10, 12).totalValue, Math.round(balance));
  });
  await test('Compound zero-return: principal plus deposits only', () => assert.equal(calc.calculateCompoundInterest(10000, 1000, 2, 0).totalValue, 34000));
  await test('Inflation reference values', () => {
    const result = calc.calculateInflation(100000, 6, 5);
    assert.equal(result.futureCost, 133823); assert.equal(result.equivalentTodayPower, 74726);
  });
  await test('EMI reference value', () => assert.equal(calc.calculateEMI(100000, 12, 1).monthlyEmi, 8885));
  await test('EMI zero-interest: exact principal repayment', () => {
    const result = calc.calculateEMI(120000, 0, 1);
    assert.equal(result.monthlyEmi, 10000); assert.equal(result.totalInterest, 0); assert.equal(result.yearlyBreakdown.at(-1).balance, 0);
  });
  await test('Savings zero-return target', () => assert.equal(calc.calculateSavingsGoal(60000, 0, 5000, 0, 1).requiredMonthlyContribution, 5000));
  const { ALL_LESSONS: lessons } = load('src/data/lessonsData');
  const { evaluateLevelUnlock } = load('src/data/unlockRequirements');
  const foundational = lessons.filter(lesson => lesson.level === 1);
  await test('Level 2 stays locked with one foundational completion', () => assert.equal(evaluateLevelUnlock(2, [foundational[0].id], lessons).isUnlocked, false));
  await test('Level 2 opens with two foundational completions', () => assert.equal(evaluateLevelUnlock(2, foundational.slice(0, 2).map(lesson => lesson.id), lessons).isUnlocked, true));
  const { gradeQuiz, recommendLesson, learningSignals } = load('src/lib/learning');
  const lesson = foundational[1];
  const correct = lesson.quiz.map(question => question.correctIndex);
  const wrong = lesson.quiz.map(question => (question.correctIndex + 1) % question.options.length);
  const grade = gradeQuiz(lesson, wrong, '2026-11-23T01:00:00.000Z');
  await test('Assessment grades answers rather than a supplied score', () => { assert.equal(grade.correct, 0); assert.equal(grade.total, wrong.length); });
  await test('Assessment rejects an incomplete submission', () => assert.throws(() => gradeQuiz(lesson, [])));
  await test('Assessment rejects invalid option indices', () => assert.throws(() => gradeQuiz(lesson, correct.map(() => 999))));
  await test('New learner receives an unlocked next lesson', () => assert.equal(recommendLesson(lessons, { completedLessonIds: [] }).lesson.id, foundational[0].id));
  await test('Weak-topic evidence changes the recommendation', () => {
    const next = recommendLesson(lessons, { completedLessonIds: [lesson.id], quizAttempts: [grade] });
    assert.equal(next.lesson.id, lesson.id); assert.equal(next.kind, 'review');
  });
  await test('A successful retest clears the earlier weak-topic recommendation', () => {
    const improved = gradeQuiz(lesson, correct, '2026-11-23T02:00:00.000Z');
    assert.equal(recommendLesson(lessons, { completedLessonIds: [lesson.id], quizAttempts: [grade, improved] }).kind, 'continue');
  });
  await test('Untested skill areas remain unscored', () => assert.ok(learningSignals(lessons).every(signal => signal.accuracy === null)));
  await test('Skill accuracy uses the latest attempt per lesson', () => {
    const improved = gradeQuiz(lesson, correct, '2026-11-23T02:00:00.000Z');
    assert.equal(learningSignals(lessons, [grade, improved])[0].accuracy, 100);
  });
  const { validateProgressUpdate } = load('src/lib/progress-validation');
  const { validateProfileUpdate, validateHealthAnswers } = load('src/lib/input-validation');
  await test('Profile rejects fields outside the editable profile', () => assert.throws(() => validateProfileUpdate({ passwordHash: 'forged' })));
  await test('Profile rejects invalid cohort values', () => assert.throws(() => validateProfileUpdate({ ageGroup: 'unknown' })));
  await test('Profile retains supported onboarding preferences', () => assert.equal(validateProfileUpdate({ name: ' Learner ', riskComfort: 'balanced', onboarded: true }).name, 'Learner'));
  await test('Health rejects scores outside the listed answers', () => assert.throws(() => validateHealthAnswers({ 'hq-1': 999 })));
  await test('Health rejects invented questions', () => assert.throws(() => validateHealthAnswers({ fake: 20 })));
  await test('Health score is recomputed from listed answers', () => assert.equal(validateHealthAnswers({ 'hq-1': 10, 'hq-2': 18 }).overallScore, 28));
  await test('Progress rejects negative XP', () => assert.throws(() => validateProgressUpdate({ xp: -1 })));
  await test('Progress rejects unknown lessons', () => assert.throws(() => validateProgressUpdate({ completedLessonIds: ['invented-lesson'] })));
  await test('Progress cannot overwrite server assessment evidence', () => assert.equal(validateProgressUpdate({ quizAttempts: [{ correct: 999 }] }).quizAttempts, undefined));
  const { SIMULATED_ASSETS: assets } = load('src/data/mockAssetsData');
  const { validateOrder, applySimulatedTrade } = load('src/lib/trading');
  const empty = { virtualCash: 100000, holdings: {}, transactions: [] };
  const buy = { assetId: assets[0].id, action: 'BUY', units: 10 };
  await test('Valid buy uses the server catalog price and preserves the input', () => {
    const result = applySimulatedTrade(empty, { ...buy, price: 0.01 }, 'buy-1', '2026-11-23');
    assert.equal(result.portfolio.virtualCash, 100000 - assets[0].currentPrice * 10);
    assert.equal(result.portfolio.transactions[0].price, assets[0].currentPrice);
    assert.equal(empty.transactions.length, 0);
  });
  for (const units of [0, -1, 1.5, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    await test(`Order rejects invalid units: ${units}`, () => assert.throws(() => validateOrder({ ...buy, units })));
  }
  await test('Order rejects an unknown asset', () => assert.throws(() => validateOrder({ ...buy, assetId: 'invented' })));
  await test('Order rejects an unknown action', () => assert.throws(() => validateOrder({ ...buy, action: 'TRANSFER' })));
  await test('Purchase cannot overspend', () => assert.throws(() => applySimulatedTrade(empty, { ...buy, units: 10000000 }, 'x', 'date')));
  await test('Sale cannot exceed owned units', () => assert.throws(() => applySimulatedTrade(empty, { ...buy, action: 'SELL' }, 'x', 'date')));
  await test('A partial sale preserves cost basis; full sale removes the position', () => {
    const bought = applySimulatedTrade(empty, buy, 'b', 'date').portfolio;
    const partial = applySimulatedTrade(bought, { ...buy, action: 'SELL', units: 4 }, 's1', 'date').portfolio;
    assert.equal(partial.holdings[buy.assetId].units, 6);
    assert.equal(partial.holdings[buy.assetId].totalInvested, assets[0].currentPrice * 6);
    const sold = applySimulatedTrade(partial, { ...buy, action: 'SELL', units: 6 }, 's2', 'date').portfolio;
    assert.equal(sold.virtualCash, 100000); assert.equal(sold.holdings[buy.assetId], undefined);
  });
  const { readTutorEvents, tutorEventResponse } = load('src/lib/tutor-stream');
  const fragmented = text => new ReadableStream({ start(controller) { for (const byte of new TextEncoder().encode(text)) controller.enqueue(new Uint8Array([byte])); controller.close(); } });
  await test('Tutor parser preserves Unicode across single-byte network chunks', async () => {
    const events = JSON.stringify({ type: 'text', text: 'Save ₹5,000 👋' }) + '\n' + JSON.stringify({ type: 'done' }) + '\n';
    assert.equal(await readTutorEvents(fragmented(events), () => {}), 'Save ₹5,000 👋');
  });
  await test('Tutor rejects a connection ending without completion', async () => assert.rejects(readTutorEvents(fragmented('{"type":"text","text":"unfinished"}\n'), () => {}), /interrupted/));
  await test('Tutor exposes a recoverable error event', async () => assert.rejects(readTutorEvents(fragmented('{"type":"error","message":"Retry the answer."}\n'), () => {}), /Retry/));
  await test('A completed provider response produces a completed answer', async () => {
    const response = tutorEventResponse((async function* () { yield { text: 'An SIP is a regular contribution.', candidates: [{ finishReason: 'STOP' }] }; })());
    assert.equal(await readTutorEvents(response.body, () => {}), 'An SIP is a regular contribution.');
  });
  await test('Provider token exhaustion is reported as incomplete', async () => {
    const response = tutorEventResponse((async function* () { yield { text: 'An SIP is', candidates: [{ finishReason: 'MAX_TOKENS' }] }; })());
    await assert.rejects(readTutorEvents(response.body, () => {}), /length limit/);
  });
  await test('A provider ending without a finish reason is incomplete', async () => {
    const response = tutorEventResponse((async function* () { yield { text: 'A partial response' }; })());
    await assert.rejects(readTutorEvents(response.body, () => {}), /could not finish/);
  });
  const { withUserLock } = load('src/lib/server-lock');
  await test('Concurrent learner mutations execute in order', async () => {
    const order = [];
    await Promise.all([withUserLock('a', async () => { await new Promise(resolve => setTimeout(resolve, 15)); order.push(1); }), withUserLock('a', async () => order.push(2))]);
    assert.equal(order.join(','), '1,2');
  });
  await test('A rejected mutation does not block the next write', async () => {
    await assert.rejects(withUserLock('b', async () => { throw new Error('failed'); }));
    assert.equal(await withUserLock('b', async () => 42), 42);
  });
  const inventory = { lessons: lessons.length, levels: 6, missions: load('src/data/missionsData').MONEY_MISSIONS.length, concepts: load('src/data/glossaryData').PLAYABLE_CONCEPTS.length, calculators: 5, games: 4, assets: assets.length };
  const output = { date: new Date().toISOString().slice(0, 10), environment: `Node ${process.version}; deterministic unit checks`, inventory, passed: results.filter(result => result.passed).length, total: results.length, results };
  fs.mkdirSync(evidence, { recursive: true });
  fs.writeFileSync(path.join(evidence, 'unit-results.json'), JSON.stringify(output, null, 2));
  console.log(JSON.stringify(output, null, 2));
  if (output.passed !== output.total) process.exitCode = 1;
})();
