'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Clock3, Flame, Sparkles, TrendingUp, Calculator, Activity, Target, Wallet, Send } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { useUserState } from '../../context/UserStateContext';
import { useAITutor } from '../../context/AITutorContext';
import { ALL_LESSONS } from '../../data/lessonsData';
import { AGE_CURRICULUM_DATA } from '../../data/ageCurriculumData';
import { LEVELS_CONFIG } from '../../data/unlockRequirements';
import { recommendLesson, learningSignals } from '../../lib/learning';
import { formatINR } from '../../lib/formatters';

const shortcuts = [
  { href: '/calculators?type=sip', title: 'SIP calculator', description: 'Explore what monthly investing could look like.', icon: TrendingUp, color: 'var(--lime-light)' },
  { href: '/calculators?type=emi', title: 'Loan EMI calculator', description: 'Understand your monthly loan payments.', icon: Calculator, color: 'var(--blue-light)' },
  { href: '/calculators?type=savings-goal', title: 'Savings goal', description: 'Break a big goal into smaller monthly steps.', icon: Target, color: 'var(--yellow-light)' },
  { href: '/health', title: 'Money health check', description: 'Find out which money habits to work on next.', icon: Activity, color: 'var(--coral-light)' },
];

const VERA_SUGGESTIONS = [
  'What should I learn first?',
  'What is compound interest?',
  'How do mutual funds work?',
  'What is a credit score?',
];

export default function DashboardPage() {
  const { profile, progress, portfolio } = useUserState();
  const { openTutor } = useAITutor();
  const [veraInput, setVeraInput] = useState('');

  const openVeraWithMessage = (message: string) => {
    openTutor({ extraContext: message });
    // Small timeout so the panel opens, then the user can see the suggestion pre-filled.
    // Actually just open with context — user sends the message themselves.
  };
  const recommendation = recommendLesson(ALL_LESSONS, progress);
  const nextLesson = recommendation.kind !== 'complete';
  const lesson = recommendation.lesson;
  const signals = learningSignals(ALL_LESSONS, progress.quizAttempts);
  const level = LEVELS_CONFIG.find((item) => item.level === lesson.level) || LEVELS_CONFIG[0];
  const levelLessons = ALL_LESSONS.filter((item) => item.level === lesson.level);
  const completedInLevel = levelLessons.filter((item) => progress.completedLessonIds.includes(item.id)).length;
  const completedCount = ALL_LESSONS.filter((item) => progress.completedLessonIds.includes(item.id)).length;
  const percent = Math.round(completedInLevel / levelLessons.length * 100);
  const ageConfig = AGE_CURRICULUM_DATA[profile.ageGroup] || AGE_CURRICULUM_DATA['18-24'];
  const invested = Object.values(portfolio.holdings).reduce((total, holding) => total + holding.units * holding.avgBuyPrice, 0);
  const total = portfolio.virtualCash + invested;
  const cashPercent = total > 0 ? Math.min(100, Math.max(0, portfolio.virtualCash / total * 100)) : 0;

  return (
    <AppShell>
      <div className="space-y-7 pb-6">
        <div className="dashboard-heading flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div><span className="eyebrow text-[var(--muted)] mb-2">Your learning space</span><h1>A little wiser, every day.<br className="sm:hidden" /> Welcome, {profile.name || 'learner'}.</h1><p>Pick up where you left off. Your next small step is ready.</p></div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card"><span><BookOpen size={15} /> Lessons completed</span><strong>{completedCount} <small>of {ALL_LESSONS.length} lessons</small></strong></div>
          <div className="stat-card"><span><Flame size={15} /> Learning streak</span><strong>{progress.streakDays} <small>{progress.streakDays === 1 ? 'day' : 'days'} in a row</small></strong></div>
          <div className="stat-card"><span><Sparkles size={15} /> Experience earned</span><strong>{progress.xp} <small>XP · {progress.levelTitle}</small></strong></div>
        </div>

        <section className="lesson-feature" aria-labelledby="next-lesson-heading">
          <div>
            <div className="flex flex-wrap items-center gap-3"><span className="nb-tag bg-[var(--surface)]">{recommendation.kind === 'review' ? 'Recommended review' : nextLesson ? 'Your next lesson' : 'Learning path complete'}</span><span className="text-xs font-medium text-[var(--tone-575e4f)]">Level {lesson.level} · {level.name}</span></div>
            <h2 id="next-lesson-heading">{nextLesson ? lesson.title : 'Look how far you’ve come.'}</h2>
            <p>{nextLesson ? lesson.shortDescription : 'You’ve completed every lesson. Revisit a favourite or put your knowledge into practice.'}</p>
            <p className="mt-3 text-sm font-semibold" data-testid="recommendation-reason">{recommendation.reason}</p>
            <div className="flex flex-wrap items-center gap-4 mt-5 text-xs font-semibold"><span className="flex items-center gap-1.5"><Clock3 size={14} /> {lesson.estimatedMinutes} min lesson</span><span className="flex items-center gap-1.5"><Sparkles size={14} /> {nextLesson ? `Earn ${lesson.xpReward} XP` : 'Ready to review'}</span></div>
            <div className="max-w-lg mt-6">
              <div className="flex justify-between gap-3 text-xs mb-2"><span>Level {lesson.level} progress</span><span className="font-semibold">{completedInLevel} of {levelLessons.length} lessons</span></div>
              <div role="progressbar" aria-label={`Level ${lesson.level} completion`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] overflow-hidden"><div style={{ width: `${percent}%` }} className="h-full bg-[var(--lime)] border-r border-[var(--border)]" /></div>
            </div>
          </div>
          <div className="lesson-feature-aside"><div className="learning-orbit" aria-hidden="true">
            <svg viewBox="0 0 144 144" width="144" height="144"><circle className="orbit-guide" cx="72" cy="72" r="65" /><circle className="orbit-track" cx="72" cy="72" r="54" /><circle className="orbit-progress" cx="72" cy="72" r="54" pathLength="100" strokeDasharray={`${percent} 100`} transform="rotate(-90 72 72)" /><circle className="orbit-dot" cx="72" cy="7" r="4" /></svg>
            <div><strong>{percent}%</strong><span>Level {lesson.level} complete</span></div>
          </div><Link href={`/learn/${lesson.id}`} className="nb-btn nb-btn-primary w-full">{recommendation.kind === 'review' ? 'Revisit lesson' : nextLesson ? 'Continue lesson' : 'Review lesson'} <ArrowRight size={16} /></Link><Link href="/learn" className="text-xs font-semibold underline underline-offset-4">View your learning path</Link></div>
        </section>

        <section className="dashboard-panel" aria-labelledby="signals-heading">
          <div className="panel-heading"><h2 id="signals-heading">Your learning signals</h2><span className="text-sm text-[var(--muted)]">Latest knowledge checks</span></div>
          <p className="text-sm text-[var(--muted)] mb-5">See where to practise next. These scores describe your answers here, rather than your overall financial readiness.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {signals.map(signal => <div key={signal.level}>
              <div className="flex justify-between gap-2 text-sm mb-2"><span className="font-semibold">{LEVELS_CONFIG.find(level => level.level === signal.level)?.name}</span><span>{signal.accuracy === null ? 'Not checked' : `${signal.accuracy}%`}</span></div>
              <div className="h-1.5 bg-[var(--muted-light)] rounded-full overflow-hidden"><div className="h-full bg-[var(--primary)]" style={{ width: `${signal.accuracy ?? 0}%` }} /></div>
              <p className="text-xs text-[var(--muted)] mt-2">{signal.total ? `${signal.correct}/${signal.total} correct across ${signal.assessedLessons} lesson${signal.assessedLessons === 1 ? '' : 's'}` : 'Complete a lesson knowledge check to begin.'}</p>
            </div>)}
          </div>
        </section>

        <div className="grid xl:grid-cols-2 gap-6">
          <section className="dashboard-panel flex flex-col" aria-labelledby="portfolio-heading">
            <div className="panel-heading"><h2 id="portfolio-heading">Your practice portfolio</h2><span className="text-[11px] px-2 py-1 rounded-md bg-[var(--lavender-light)] border border-[var(--tone-cedcd4)]">Virtual money</span></div>
            <div className="flex items-center gap-3"><span className="feature-icon bg-[var(--lime-light)]"><Wallet size={22} /></span><div><p className="text-xs text-[var(--muted)]">Cash + amount invested</p><p className="font-display text-3xl font-bold tracking-tight">{formatINR(total)}</p></div></div>
            <p className="text-sm text-[var(--muted)] mt-5 leading-relaxed">{invested === 0 ? 'Your practice money is ready. Explore an investment and see how a portfolio works, without risking real money.' : 'Keep exploring and learning. This summary shows your holdings at their purchase cost.'}</p>
            <div className="mt-6 mb-2 h-3 rounded-full border border-[var(--border)] bg-[var(--lavender)] overflow-hidden" role="img" aria-label={`Available cash ${formatINR(portfolio.virtualCash)}, invested at cost ${formatINR(invested)}`}><div style={{ width: `${cashPercent}%` }} className="h-full bg-[var(--tone-a5d6c3)]" /></div>
            <div className="flex flex-wrap justify-between gap-2 text-xs mb-6"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--tone-a5d6c3)] border border-[var(--border)]" />Cash: {formatINR(portfolio.virtualCash)}</span><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[var(--lavender)] border border-[var(--border)]" />Invested: {formatINR(invested)}</span></div>
            <Link href="/practice" className="nb-btn nb-btn-secondary w-full mt-auto">Explore the simulator <ArrowUpRight size={17} /></Link>
          </section>
          <section className="dashboard-panel" aria-labelledby="tools-heading"><div className="panel-heading"><h2 id="tools-heading">Make it practical</h2><Link href="/calculators">All calculators</Link></div>{shortcuts.map((item) => <Link href={item.href} className="tool-shortcut" key={item.href}><span className="feature-icon" style={{ background: item.color }}><item.icon size={20} /></span><div className="flex-1"><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight size={16} className="shrink-0" /></Link>)}</section>
        </div>

        <section className="rounded-xl border border-[var(--tone-dcd3eb)] bg-[var(--lavender-light)] p-5 sm:p-6 flex flex-col sm:flex-row justify-between gap-5" aria-labelledby="track-heading"><div><span className="eyebrow text-[var(--tone-526a61)]">Learning that fits your life</span><h2 id="track-heading" className="font-display text-xl font-bold mt-2">{ageConfig.title}</h2><p className="text-sm text-[var(--tone-526a61)] mt-1">{ageConfig.tagline}</p><div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">{ageConfig.focusTopics.slice(0, 3).map((topic) => <span key={topic} className="text-xs flex items-center gap-1.5"><Check size={13} />{topic}</span>)}</div></div><Link href="/profile" className="text-sm font-semibold underline underline-offset-4 shrink-0 self-start">Adjust your track</Link></section>

        {/* Ask Vera Section */}
        <section className="rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]" aria-labelledby="vera-heading">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-[var(--lavender)] border-2 border-[var(--border)] flex items-center justify-center shrink-0">
              <Sparkles size={15} />
            </div>
            <div>
              <h2 id="vera-heading" className="font-display font-black text-base text-[var(--ink)] leading-tight">Ask Vera</h2>
              <p className="text-xs text-[var(--muted)]">Curious about money? Ask me anything.</p>
            </div>
          </div>
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={veraInput}
              onChange={(e) => setVeraInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && veraInput.trim()) {
                  openVeraWithMessage(veraInput.trim());
                  setVeraInput('');
                }
              }}
              placeholder='What is an SIP?'
              className="flex-1 px-3 py-2 text-sm border-2 border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--lavender)] transition-all bg-[var(--surface-raised)]"
            />
            <button
              onClick={() => { if (veraInput.trim()) { openVeraWithMessage(veraInput.trim()); setVeraInput(''); } }}
              disabled={!veraInput.trim()}
              className="px-3 py-2 bg-[var(--lavender)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-40 disabled:pointer-events-none"
              aria-label="Ask Vera"
            >
              <Send size={15} className="text-[var(--ink)]" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {VERA_SUGGESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => { openVeraWithMessage(q); }}
                className="text-xs font-medium px-2.5 py-1 bg-[var(--lavender-light)] border border-[var(--tone-c4b5f0)] rounded-full hover:bg-[var(--lavender)] hover:border-[var(--border)] transition-all text-[var(--tone-526a61)] hover:text-[var(--ink)]"
              >
                {q}
              </button>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
