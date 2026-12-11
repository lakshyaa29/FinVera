import type { UserProfile } from '../types';
import { HEALTH_QUESTIONS } from '../data/healthData';

export function validateProfileUpdate(input: unknown): Partial<UserProfile> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Provide a valid profile.');
  const body = input as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  const allowed = ['name', 'ageGroup', 'occupation', 'knowledgeLevel', 'riskComfort', 'learningGoals', 'onboarded'];
  if (Object.keys(body).some(key => !allowed.includes(key))) throw new Error('That profile field cannot be changed here.');
  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || !body.name.trim() || body.name.length > 80) throw new Error('Enter a name of 1 to 80 characters.');
    result.name = body.name.trim();
  }
  const enums = { ageGroup: ['13-17','18-24','25-34','35+'], occupation: ['student','working','entrepreneur','other'], knowledgeLevel: ['beginner','intermediate','advanced'], riskComfort: ['cautious','balanced','growth'] };
  for (const [key, values] of Object.entries(enums)) {
    if (body[key] === undefined) continue;
    if (typeof body[key] !== 'string' || !values.includes(body[key])) throw new Error(`Choose a valid ${key}.`);
    result[key] = body[key];
  }
  if (body.learningGoals !== undefined) {
    if (!Array.isArray(body.learningGoals) || body.learningGoals.length > 20 || body.learningGoals.some(goal => typeof goal !== 'string' || !goal.trim() || goal.length > 100)) throw new Error('Choose valid learning goals.');
    result.learningGoals = [...new Set(body.learningGoals)];
  }
  if (body.onboarded !== undefined) {
    if (typeof body.onboarded !== 'boolean') throw new Error('Invalid onboarding value.');
    result.onboarded = body.onboarded;
  }
  return result as Partial<UserProfile>;
}

export function validateHealthAnswers(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Provide valid assessment answers.');
  const scores: Record<string, number> = {};
  for (const [id, points] of Object.entries(input)) {
    const question = HEALTH_QUESTIONS.find(question => question.id === id);
    if (!question || typeof points !== 'number' || !question.options.some(option => option.points === points)) throw new Error('Choose a listed answer for each health question.');
    scores[id] = points;
  }
  return { scores, overallScore: Object.values(scores).reduce((sum, value) => sum + value, 0) };
}
