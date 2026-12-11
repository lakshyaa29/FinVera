'use client';

import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import {
  UserProfile,
  UserProgress,
  SimulatedPortfolio,
  AgeGroup,
  LessonLevel,
  QuizAttempt,
} from '../types';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../lib/storage';
import { ALL_LESSONS } from '../data/lessonsData';
import { evaluateLevelUnlock } from '../data/unlockRequirements';

export function getLevelTitleForXP(xp: number): string {
  if (xp >= 4500) return 'Wealth Builder';
  if (xp >= 2800) return 'FinVera Pro';
  if (xp >= 1500) return 'Investing Explorer';
  if (xp >= 700) return 'Finance Learner';
  if (xp >= 250) return 'Money Explorer';
  return 'Money Beginner';
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Learner',
  ageGroup: '18-24',
  occupation: 'student',
  knowledgeLevel: 'beginner',
  learningGoals: ['Money Basics', 'Investing', 'Mutual Funds & SIP'],
  riskComfort: 'balanced',
  onboarded: true,
  createdAt: new Date().toISOString(),
};

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  levelTitle: 'Money Beginner',
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedLessonIds: [],
  unlockedLevels: [1],
  completedMissions: [],
  exploredCalculators: [],
  achievements: [],
  weeklyActivity: [false, false, false, false, false, false, false],
  comboCount: 0,
  aiInteractions: 0,
  dailyQuests: [],
};

const DEFAULT_PORTFOLIO: SimulatedPortfolio = {
  virtualCash: 100000, // ₹1,00,000 initial virtual capital
  holdings: {},
  transactions: [],
};

const DEFAULT_HEALTH_SCORES: Record<string, number> = {};

interface UserStateContextType {
  profile: UserProfile;
  progress: UserProgress;
  portfolio: SimulatedPortfolio;
  healthScores: Record<string, number>;
  isLoaded: boolean;
  syncStatus: 'saving' | 'saved' | 'error' | 'local';
  retrySync: () => void;
  recordAssessment: (lessonId: string, answers: number[]) => Promise<QuizAttempt>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setAgeGroup: (age: AgeGroup) => void;
  completeLesson: (lessonId: string, xpEarned: number) => { newAchievements: string[] };
  completeMission: (missionId: string, xpEarned: number) => void;
  exploreCalculator: (calcId: string) => void;
  recordQuizPass: () => void;
  buyAsset: (assetId: string, symbol: string, name: string, units: number, price: number) => Promise<{ success: boolean; message: string }>;
  sellAsset: (assetId: string, units: number, price: number) => Promise<{ success: boolean; message: string }>;
  setHealthScore: (questionId: string, points: number) => void;
  awardGlossaryXp: (conceptId: string, stage: string, xpAmount: number) => void;
  addMicroXp: (amount: number, reason: string) => { xpAwarded: number; comboBonus: number };
  addAIInteraction: () => void;
  resetAllData: () => Promise<void>;
  logout: () => Promise<void>;
}

const UserStateContext = createContext<UserStateContextType | undefined>(undefined);

export function UserStateProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [progress, setProgressState] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [portfolio, setPortfolioState] = useState<SimulatedPortfolio>(DEFAULT_PORTFOLIO);
  const [healthScores, setHealthScoresState] = useState<Record<string, number>>(DEFAULT_HEALTH_SCORES);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'saving' | 'saved' | 'error' | 'local'>('local');
  const queue = useRef<Promise<void>>(Promise.resolve());
  const pendingSync = useRef(0);
  const failedSync = useRef(new Map<string, unknown>());
  const tradePending = useRef(false);

  // Full snapshots are sent in order, so an older response cannot replace a
  // newer update. Failed writes remain visible and can be retried explicitly.
  const syncState = (url: string, payload: unknown) => {
    pendingSync.current++;
    setSyncStatus('saving');
    queue.current = queue.current.then(async () => {
      try {
        const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error('Save failed');
        failedSync.current.delete(url);
      } catch { failedSync.current.set(url, payload); }
      finally {
        pendingSync.current--;
        if (!pendingSync.current) setSyncStatus(failedSync.current.size ? 'error' : 'saved');
      }
    });
  };
  const retrySync = () => {
    for (const [url, payload] of failedSync.current) syncState(url, payload);
  };

  const recordAssessment = async (lessonId: string, answers: number[]) => {
    await queue.current;
    const response = await fetch('/api/assessment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lessonId, answers }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Your check could not be saved. Try again.');
    setProgressState(previous => {
      const next = { ...previous, quizAttempts: data.quizAttempts };
      saveToStorage(STORAGE_KEYS.PROGRESS, next);
      return next;
    });
    return data.attempt as QuizAttempt;
  };


  // Load state from server session on initial mount, falling back to local storage
  useEffect(() => {
    async function initSession() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            const today = new Date().toISOString().split('T')[0];
            const lastDate = data.progress?.lastActiveDate;
            let currentStreak = data.progress?.streakDays || 0;

            if (lastDate) {
              const last = new Date(lastDate);
              const curr = new Date(today);
              const diffTime = Math.abs(curr.getTime() - last.getTime());
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

              if (diffDays === 1) {
                currentStreak += 1;
              } else if (diffDays > 1) {
                currentStreak = 1;
              }
            } else {
              currentStreak = 1;
            }

            const unlocked: number[] = [1];
            for (let lvl = 2; lvl <= 6; lvl++) {
              const r = evaluateLevelUnlock(
                lvl as LessonLevel,
                data.progress?.completedLessonIds || [],
                ALL_LESSONS
              );
              if (r.isUnlocked) unlocked.push(lvl);
            }

            const activeProgress: UserProgress = {
              ...data.progress,
              streakDays: currentStreak,
              lastActiveDate: today,
              unlockedLevels: unlocked,
              levelTitle: getLevelTitleForXP(data.progress?.xp || 0),
            };

            setProfileState(data.profile);
            setProgressState(activeProgress);
            setPortfolioState(data.portfolio || DEFAULT_PORTFOLIO);
            setHealthScoresState(data.healthScores || {});
            setIsLoaded(true);
            setSyncStatus('saved');

            saveToStorage(STORAGE_KEYS.PROFILE, data.profile);
            saveToStorage(STORAGE_KEYS.PROGRESS, activeProgress);
            saveToStorage(STORAGE_KEYS.PORTFOLIO, data.portfolio || DEFAULT_PORTFOLIO);
            saveToStorage(STORAGE_KEYS.HEALTH, data.healthScores || {});

            syncState('/api/progress', { streakDays: currentStreak, lastActiveDate: today });

            return;
          }
        }
      } catch (err) {
        console.error('Failed to load session from server:', err);
      }

      // Fallback for unauthenticated or offline preview
      const savedProfile = loadFromStorage<UserProfile>(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
      const savedProgress = loadFromStorage<UserProgress>(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS);
      const savedPortfolio = loadFromStorage<SimulatedPortfolio>(STORAGE_KEYS.PORTFOLIO, DEFAULT_PORTFOLIO);
      const savedHealth = loadFromStorage<Record<string, number>>(STORAGE_KEYS.HEALTH, DEFAULT_HEALTH_SCORES);

      // Refresh streak if needed
      const today = new Date().toISOString().split('T')[0];
      const lastDate = savedProgress.lastActiveDate;
      let currentStreak = savedProgress.streakDays || 1;

      if (lastDate) {
        const last = new Date(lastDate);
        const curr = new Date(today);
        const diffTime = Math.abs(curr.getTime() - last.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          currentStreak += 1;
        } else if (diffDays > 1) {
          currentStreak = 1;
        }
      }

      const unlocked: number[] = [1];
      for (let lvl = 2; lvl <= 6; lvl++) {
        const res = evaluateLevelUnlock(lvl as LessonLevel, savedProgress.completedLessonIds || [], ALL_LESSONS);
        if (res.isUnlocked) {
          unlocked.push(lvl);
        }
      }

      const updatedProgress = {
        ...savedProgress,
        streakDays: currentStreak,
        lastActiveDate: today,
        unlockedLevels: unlocked,
        levelTitle: getLevelTitleForXP(savedProgress.xp || 0),
      };

      setProfileState(savedProfile);
      setProgressState(updatedProgress);
      setPortfolioState(savedPortfolio);
      setHealthScoresState(savedHealth);
      setIsLoaded(true);

      saveToStorage(STORAGE_KEYS.PROGRESS, updatedProgress);
    }

    initSession();
  }, []);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfileState((prev) => {
      const next = { ...prev, ...updates };
      saveToStorage(STORAGE_KEYS.PROFILE, next);
      return next;
    });

    syncState('/api/profile', updates);
  };

  const setAgeGroup = (age: AgeGroup) => {
    updateProfile({ ageGroup: age });
  };

  const completeLesson = (lessonId: string, xpEarned: number) => {
    const newAchievements: string[] = [];

    setProgressState((prev) => {
      const isAlreadyDone = prev.completedLessonIds.includes(lessonId);
      const newCompleted = isAlreadyDone ? prev.completedLessonIds : [...prev.completedLessonIds, lessonId];
      const newXp = isAlreadyDone ? prev.xp : prev.xp + xpEarned;
      const newLevelTitle = getLevelTitleForXP(newXp);

      // Evaluate new level unlocks
      const newUnlocked: number[] = [1];
      for (let lvl = 2; lvl <= 6; lvl++) {
        const res = evaluateLevelUnlock(lvl as LessonLevel, newCompleted, ALL_LESSONS);
        if (res.isUnlocked) {
          newUnlocked.push(lvl);
        }
      }

      // Achievement checks
      const curAchievements = [...prev.achievements];
      const checkAndAward = (achId: string) => {
        if (!curAchievements.includes(achId)) {
          curAchievements.push(achId);
          newAchievements.push(achId);
        }
      };

      if (newCompleted.length >= 1) checkAndAward('first-lesson');
      if (newCompleted.length >= 10) checkAndAward('lessons-10-complete');
      if (newCompleted.length >= 25) checkAndAward('lessons-25-complete');

      // Check level 1 complete
      const level1Lessons = ALL_LESSONS.filter((l) => l.level === 1).map((l) => l.id);
      if (level1Lessons.every((id) => newCompleted.includes(id))) {
        checkAndAward('money-basics-complete');
      }

      if (newUnlocked.includes(3)) checkAndAward('banking-unlocked');
      if (newUnlocked.includes(4)) checkAndAward('credit-unlocked');
      if (newUnlocked.includes(5)) checkAndAward('investing-unlocked');

      const nextProgress: UserProgress = {
        ...prev,
        xp: newXp,
        levelTitle: newLevelTitle,
        completedLessonIds: newCompleted,
        unlockedLevels: newUnlocked,
        achievements: curAchievements,
      };

      saveToStorage(STORAGE_KEYS.PROGRESS, nextProgress);

      syncState('/api/progress', nextProgress);

      return nextProgress;
    });

    return { newAchievements };
  };

  const completeMission = (missionId: string, xpEarned: number) => {
    setProgressState((prev) => {
      if (prev.completedMissions.includes(missionId)) return prev;
      const nextMissions = [...prev.completedMissions, missionId];
      const nextXp = prev.xp + xpEarned;
      const next: UserProgress = {
        ...prev,
        completedMissions: nextMissions,
        xp: nextXp,
        levelTitle: getLevelTitleForXP(nextXp),
      };
      saveToStorage(STORAGE_KEYS.PROGRESS, next);

      syncState('/api/progress', next);

      return next;
    });
  };

  const exploreCalculator = (calcId: string) => {
    setProgressState((prev) => {
      if (prev.exploredCalculators.includes(calcId)) return prev;
      const nextCalcs = [...prev.exploredCalculators, calcId];
      const nextAchievements = [...prev.achievements];
      let bonusXp = 25;

      if (nextCalcs.length >= 5 && !nextAchievements.includes('calculator-explorer')) {
        nextAchievements.push('calculator-explorer');
        bonusXp += 75;
      }

      const next: UserProgress = {
        ...prev,
        exploredCalculators: nextCalcs,
        achievements: nextAchievements,
        xp: prev.xp + bonusXp,
        levelTitle: getLevelTitleForXP(prev.xp + bonusXp),
      };
      saveToStorage(STORAGE_KEYS.PROGRESS, next);

      syncState('/api/progress', next);

      return next;
    });
  };

  const recordQuizPass = () => {
    setProgressState((prev) => {
      if (prev.achievements.includes('first-quiz')) return prev;
      const nextAchievements = [...prev.achievements, 'first-quiz'];
      const nextXp = prev.xp + 50;
      const next: UserProgress = {
        ...prev,
        achievements: nextAchievements,
        xp: nextXp,
        levelTitle: getLevelTitleForXP(nextXp),
      };
      saveToStorage(STORAGE_KEYS.PROGRESS, next);

      syncState('/api/progress', next);

      return next;
    });
  };

  const executeTrade = async (assetId: string, action: 'BUY' | 'SELL', units: number) => {
    if (tradePending.current) return { success: false, message: 'An order is already being saved.' };
    if (!Number.isSafeInteger(units) || units <= 0) return { success: false, message: 'Enter a positive whole number of units.' };
    tradePending.current = true;
    try {
      const response = await fetch('/api/trade', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ assetId, action, units }) });
      const data = await response.json();
      if (!response.ok) return { success: false, message: data.error || 'The order could not be saved. Please retry.' };
      setPortfolioState(data.portfolio);
      saveToStorage(STORAGE_KEYS.PORTFOLIO, data.portfolio);
      if (action === 'BUY') setProgressState(previous => {
        if (previous.achievements.includes('first-simulation')) return previous;
        const xp = previous.xp + 100;
        const next = { ...previous, achievements: [...previous.achievements, 'first-simulation'], xp, levelTitle: getLevelTitleForXP(xp) };
        saveToStorage(STORAGE_KEYS.PROGRESS, next);
        syncState('/api/progress', next);
        return next;
      });
      return { success: true, message: data.message as string };
    } catch { return { success: false, message: 'Connection lost. Check your portfolio after reconnecting before retrying the order.' }; }
    finally { tradePending.current = false; }
  };

  const buyAsset = (assetId: string, _symbol: string, _name: string, units: number, _price: number) => executeTrade(assetId, 'BUY', units);
  const sellAsset = (assetId: string, units: number, _price: number) => executeTrade(assetId, 'SELL', units);

  const setHealthScore = (questionId: string, points: number) => {
    setHealthScoresState((prev) => {
      const next = { ...prev, [questionId]: points };
      saveToStorage(STORAGE_KEYS.HEALTH, next);

      const total = Object.values(next).reduce((sum, v) => sum + v, 0);
      syncState('/api/health', { scores: next, overallScore: total });

      return next;
    });
  };

  const awardGlossaryXp = (conceptId: string, stage: string, xpAmount: number) => {
    setProgressState((prev) => {
      const nextXp = prev.xp + xpAmount;
      const nextAchievements = [...prev.achievements];
      if (!nextAchievements.includes('first-concept')) {
        nextAchievements.push('first-concept');
      }

      const next: UserProgress = {
        ...prev,
        xp: nextXp,
        levelTitle: getLevelTitleForXP(nextXp),
        achievements: nextAchievements,
      };
      saveToStorage(STORAGE_KEYS.PROGRESS, next);

      syncState('/api/progress', next);

      return next;
    });
  };

  const addMicroXp = (amount: number, reason: string) => {
    let comboBonus = 0;

    setProgressState((prev) => {
      let nextComboCount = prev.comboCount;
      if (reason === 'correct_answer') {
        nextComboCount += 1;
        if (nextComboCount >= 3) {
          comboBonus = 10 + (Math.floor(nextComboCount / 3) * 5); // Example scaling bonus
        }
      } else if (reason === 'wrong_answer') {
        nextComboCount = 0;
      }

      const nextXp = prev.xp + amount + comboBonus;
      const next: UserProgress = {
        ...prev,
        comboCount: nextComboCount,
        xp: nextXp,
        levelTitle: getLevelTitleForXP(nextXp),
      };

      saveToStorage(STORAGE_KEYS.PROGRESS, next);

      // Sync softly, without blocking
      syncState('/api/progress', next);

      return next;
    });

    return { xpAwarded: amount, comboBonus };
  };

  const addAIInteraction = () => {
    setProgressState((prev) => {
      const nextAi = prev.aiInteractions + 1;
      // Award 5 XP for asking AI
      const nextXp = prev.xp + 5;
      const next: UserProgress = {
        ...prev,
        aiInteractions: nextAi,
        xp: nextXp,
        levelTitle: getLevelTitleForXP(nextXp),
      };

      saveToStorage(STORAGE_KEYS.PROGRESS, next);
      syncState('/api/progress', next);
      return next;
    });
  };

  const clearLocalSession = () => {
    setProfileState(DEFAULT_PROFILE);
    setProgressState(DEFAULT_PROGRESS);
    setPortfolioState(DEFAULT_PORTFOLIO);
    setHealthScoresState(DEFAULT_HEALTH_SCORES);
    saveToStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
    saveToStorage(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS);
    saveToStorage(STORAGE_KEYS.PORTFOLIO, DEFAULT_PORTFOLIO);
    saveToStorage(STORAGE_KEYS.HEALTH, DEFAULT_HEALTH_SCORES);
  };

  const resetAllData = async () => {
    await queue.current;
    const response = await fetch('/api/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ confirm: true }) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Progress could not be reset.');
    failedSync.current.clear();
    setSyncStatus('saved');
    setProgressState(data.progress);
    setPortfolioState(data.portfolio);
    setHealthScoresState(data.healthScores);
    saveToStorage(STORAGE_KEYS.PROGRESS, data.progress);
    saveToStorage(STORAGE_KEYS.PORTFOLIO, data.portfolio);
    saveToStorage(STORAGE_KEYS.HEALTH, data.healthScores);
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error('Logout error:', e);
    }
    clearLocalSession();
    window.location.href = '/login';
  };

  return (
    <UserStateContext.Provider
      value={{
        profile,
        progress,
        portfolio,
        healthScores,
        isLoaded,
        syncStatus,
        retrySync,
        recordAssessment,
        updateProfile,
        setAgeGroup,
        completeLesson,
        completeMission,
        exploreCalculator,
        recordQuizPass,
        buyAsset,
        sellAsset,
        setHealthScore,
        awardGlossaryXp,
        addMicroXp,
        addAIInteraction,
        resetAllData,
        logout,
      }}
    >
      {children}
    </UserStateContext.Provider>
  );
}

export function useUserState() {
  const context = useContext(UserStateContext);
  if (!context) {
    throw new Error('useUserState must be used within a UserStateProvider');
  }
  return context;
}
