import type { UserProgress } from '../types';
import { ALL_LESSONS } from '../data/lessonsData';
import { MONEY_MISSIONS } from '../data/missionsData';
import { evaluateLevelUnlock } from '../data/unlockRequirements';

export function validateProgressUpdate(input: unknown): Partial<UserProgress> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Provide a valid progress update.');
  const body = input as Record<string, unknown>;
  const next: Record<string, unknown> = {};
  for (const field of ['xp', 'streakDays', 'comboCount', 'aiInteractions']) {
    if (body[field] !== undefined) {
      if (!Number.isSafeInteger(body[field]) || (body[field] as number) < 0 || (body[field] as number) > 10_000_000) throw new Error(`Invalid ${field}.`);
      next[field] = body[field];
    }
  }
  for (const field of ['completedLessonIds', 'completedMissions', 'exploredCalculators', 'achievements']) {
    const value = body[field];
    if (value === undefined) continue;
    if (!Array.isArray(value) || value.length > 200 || value.some(id => typeof id !== 'string' || id.length > 100)) throw new Error(`Invalid ${field}.`);
    if (field === 'completedLessonIds' && value.some(id => !ALL_LESSONS.some(lesson => lesson.id === id))) throw new Error('Unknown lesson.');
    if (field === 'completedMissions' && value.some(id => !MONEY_MISSIONS.some(mission => mission.id === id))) throw new Error('Unknown mission.');
    next[field] = [...new Set(value)];
  }
  if (body.weeklyActivity !== undefined) {
    if (!Array.isArray(body.weeklyActivity) || body.weeklyActivity.length !== 7 || body.weeklyActivity.some(value => typeof value !== 'boolean')) throw new Error('Invalid weekly activity.');
    next.weeklyActivity = body.weeklyActivity;
  }
  if (body.lastActiveDate !== undefined) {
    if (typeof body.lastActiveDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.lastActiveDate)) throw new Error('Invalid activity date.');
    next.lastActiveDate = body.lastActiveDate;
  }
  // Assessment evidence is server-owned. Never copy client quizAttempts.
  // Unlocks and level labels are derived from validated inputs below.
  if (typeof next.xp === 'number') {
    const xp = next.xp;
    next.levelTitle = xp >= 4500 ? 'Wealth Builder' : xp >= 2800 ? 'FinVera Pro' : xp >= 1500 ? 'Investing Explorer' : xp >= 700 ? 'Finance Learner' : xp >= 250 ? 'Money Explorer' : 'Money Beginner';
  }
  if (Array.isArray(next.completedLessonIds)) {
    next.unlockedLevels = [1, 2, 3, 4, 5, 6].filter(level => evaluateLevelUnlock(level as 1 | 2 | 3 | 4 | 5 | 6, next.completedLessonIds as string[], ALL_LESSONS).isUnlocked);
  }
  return next as Partial<UserProgress>;
}
