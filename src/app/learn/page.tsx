'use client';

import React from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { useUserState } from '../../context/UserStateContext';
import { ALL_LESSONS } from '../../data/lessonsData';
import { LEVELS_CONFIG } from '../../data/unlockRequirements';
import { RoadmapLevelNode } from '../../components/roadmap/RoadmapLevelNode';
import { GrowthPathMotif } from '../../components/graphics/FinVeraGraphics';

export default function LearnRoadmapPage() {
  const { progress } = useUserState();

  const totalLessons = ALL_LESSONS.length;
  const completedCount = progress.completedLessonIds.length;
  const totalXpAvailable = ALL_LESSONS.reduce((acc, l) => acc + l.xpReward, 0);

  return (
    <AppShell>
      <div className="space-y-8 max-w-4xl mx-auto pb-12">
        {/* Roadmap Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[var(--border)]">
          <div>
            <span className="nb-tag bg-[var(--lime)] text-[var(--ink)] mb-2">
              ONE STEP AT A TIME
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[var(--ink)] tracking-tight">
              Your money learning path
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 font-medium">
              Start with everyday money skills. Complete lessons to unlock the next level and build your confidence.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 flex-wrap justify-end">
            <div className="px-4 py-2.5 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] text-center min-w-[110px] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
              <p className="font-mono text-[10px] text-[var(--muted)] uppercase font-bold">Total XP</p>
              <p className="font-display font-black text-lg text-[var(--positive)]">
                {progress.xp} <span className="text-xs text-[var(--muted)] line-through">{totalXpAvailable}</span>
              </p>
            </div>
            <div className="px-4 py-2.5 rounded-lg bg-[var(--yellow)] border-2 border-[var(--border)] text-center min-w-[110px] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
              <p className="font-mono text-[10px] text-[var(--ink)] uppercase font-bold">Streak</p>
              <p className="font-display font-black text-lg text-[var(--ink)]">
                🔥 {progress.streakDays} Days
              </p>
            </div>
          </div>
        </div>

        {/* Daily Quests Board */}
        {progress.dailyQuests && progress.dailyQuests.length > 0 && (
          <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-black text-xl text-[var(--ink)] uppercase">Daily Quests</h3>
              <span className="nb-tag bg-[var(--lavender)] text-[var(--ink)]">RESETS AT MIDNIGHT</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {progress.dailyQuests.map((quest) => (
                <div key={quest.id} className="p-3 border-2 border-[var(--border)] rounded-lg bg-[var(--surface-raised)]">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-sm leading-tight text-[var(--ink)]">
                      {quest.type === 'complete_lesson' && 'Complete 1 Lesson'}
                      {quest.type === 'use_ai_tutor' && 'Ask Vera 3 Questions'}
                      {quest.type === 'perfect_combo' && 'Get a 3x Combo'}
                    </p>
                    {quest.completed && <span className="text-xl">✅</span>}
                  </div>
                  <div className="w-full bg-[var(--tone-e5e5e5)] h-3 rounded-full border border-[var(--border)] overflow-hidden">
                    <div
                      className={`h-full ${quest.completed ? 'bg-[var(--lime)]' : 'bg-[var(--blue)]'}`}
                      style={{ width: `${Math.min(100, (quest.current / quest.target) * 100)}%` }}
                    />
                  </div>
                  <p className="text-right text-xs font-mono font-bold text-[var(--muted)] mt-1">
                    {quest.current}/{quest.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Growth Path brand motif banner */}
        <div className="bg-[var(--surface-raised)] border-3 border-[var(--border)] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs font-display font-bold text-[var(--ink)]">
            <span className="bg-[var(--yellow)] px-2 py-0.5 border border-[var(--border)] rounded mr-2">
              HOW IT WORKS
            </span>
            Finish the lessons in each level to open up the next part of your path.
          </div>
          <GrowthPathMotif className="w-48 h-5 shrink-0" />
        </div>

        {/* Roadmap Nodes List (Levels 1 to 6) */}
        <div className="space-y-6 relative">
          {LEVELS_CONFIG.map((lvl, index) => {
            const levelLessons = ALL_LESSONS.filter((l) => l.level === lvl.level);

            return (
              <div key={lvl.level} className="relative">
                {/* Thick black connecting line between levels */}
                {index < LEVELS_CONFIG.length - 1 && (
                  <div className="hidden sm:block absolute left-9 top-full h-6 w-1 bg-[var(--ink)] z-10 -ml-0.5" />
                )}

                <RoadmapLevelNode
                  levelNumber={lvl.level}
                  levelTitle={lvl.name}
                  badge={lvl.badge}
                  icon={lvl.icon}
                  description={lvl.description}
                  lessons={levelLessons}
                  completedLessonIds={progress.completedLessonIds}
                  allLessons={ALL_LESSONS}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
