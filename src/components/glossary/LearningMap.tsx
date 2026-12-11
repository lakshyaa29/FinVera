'use client';

import React from 'react';
import { PlayableConcept, GlossaryCategory, ConceptMasteryStatus } from '../../types';
import { Lock, Star, CheckCircle2, Play, Sparkles, Award } from 'lucide-react';

interface LearningMapProps {
  concepts: PlayableConcept[];
  masteryMap: Record<string, ConceptMasteryStatus>;
  onSelectConcept: (concept: PlayableConcept) => void;
}

const CATEGORY_ORDER: { category: GlossaryCategory; title: string; emoji: string; accentBg: string; desc: string }[] = [
  {
    category: 'Money Basics',
    title: 'Level 1: Money Basics',
    emoji: '💰',
    accentBg: 'bg-[var(--yellow)]',
    desc: 'Foundational money rules, inflation survival, and emergency funds.',
  },
  {
    category: 'Banking',
    title: 'Level 2: Banking & Central Bank',
    emoji: '🏦',
    accentBg: 'bg-[var(--blue)]',
    desc: 'How RBI controls rates, fixed deposits, and bank safety insurance.',
  },
  {
    category: 'Credit',
    title: 'Level 3: Credit & Borrowing',
    emoji: '💳',
    accentBg: 'bg-[var(--tone-dec9cf)]',
    desc: 'Mastering CIBIL scores, loan EMIs, and debt traps.',
  },
  {
    category: 'Investing',
    title: 'Level 4: Long-Term Investing',
    emoji: '📈',
    accentBg: 'bg-[var(--lime)]',
    desc: 'Compounding miracles, equity ownership, mutual funds, and automated SIPs.',
  },
  {
    category: 'Markets',
    title: 'Level 5: Market Dynamics',
    emoji: '📊',
    accentBg: 'bg-[var(--yellow)]',
    desc: 'Bull vs bear cycles, market capitalization, and volatility.',
  },
  {
    category: 'Risk',
    title: 'Level 6: Risk Management',
    emoji: '⚖️',
    accentBg: 'bg-[var(--tone-dec9cf)]',
    desc: 'Asset allocation, avoiding concentration catastrophe, and risk resilience.',
  },
  {
    category: 'Taxes',
    title: 'Level 7: Taxes & Optimization',
    emoji: '🧾',
    accentBg: 'bg-[var(--blue)]',
    desc: 'Capital gains rules, Budget 2024 thresholds, and tax-saving.',
  },
  {
    category: 'Wealth',
    title: 'Level 8: Wealth & Freedom',
    emoji: '💎',
    accentBg: 'bg-[var(--lime)]',
    desc: 'Net worth calculations, financial independence, and generational security.',
  },
];

export function LearningMap({ concepts, masteryMap, onSelectConcept }: LearningMapProps) {
  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {CATEGORY_ORDER.map((tier, tierIdx) => {
        const tierConcepts = concepts
          .filter((c) => c.category === tier.category)
          .sort((a, b) => a.order - b.order);

        if (tierConcepts.length === 0) return null;

        const masteredInTier = tierConcepts.filter(
          (c) => masteryMap[c.id] === 'mastered'
        ).length;
        const isTierComplete = masteredInTier === tierConcepts.length;

        return (
          <div key={tier.category} className="relative">
            {/* Connecting solid black line to next tier */}
            {tierIdx < CATEGORY_ORDER.length - 1 && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-1 h-12 bg-[var(--ink)] z-0 translate-y-full" />
            )}

            {/* Tier Header Neo-Brutalist Card */}
            <div className="relative z-10 p-5 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-lg border-2 border-[var(--border)] ${tier.accentBg} flex items-center justify-center text-2xl shadow-[2px_2px_0px_rgba(35,61,51,0.14)] text-[var(--ink)] font-black shrink-0`}
                  >
                    {tier.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-black font-space-grotesk text-[var(--ink)]">
                        {tier.title}
                      </h3>
                      {isTierComplete && (
                        <span className="flex items-center gap-1 text-[10px] font-black font-mono px-2 py-0.5 rounded bg-[var(--lime)] text-[var(--ink)] border border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
                          <CheckCircle2 className="w-3 h-3 text-[var(--ink)]" />
                          <span>TIER MASTERED</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[var(--ink)]/75 mt-0.5">{tier.desc}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-black text-[var(--ink)] bg-[var(--bg)] px-2 py-0.5 border border-[var(--border)] rounded">
                    {masteredInTier} / {tierConcepts.length} Mastered
                  </span>
                  <div className="w-28 bg-[var(--muted-light)] border-2 border-[var(--border)] rounded-full h-3 mt-1.5 overflow-hidden">
                    <div
                      style={{ width: `${(masteredInTier / tierConcepts.length) * 100}%` }}
                      className="bg-[var(--lime)] h-full transition-all duration-300 border-r border-[var(--border)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Concept Nodes - Winding Path */}
            <div className="relative z-10 flex flex-col items-center space-y-4">
              {tierConcepts.map((concept, cIdx) => {
                const status = masteryMap[concept.id] || 'learning';
                const isMastered = status === 'mastered';

                const offsetClass =
                  cIdx % 3 === 1
                    ? 'sm:translate-x-8'
                    : cIdx % 3 === 2
                    ? 'sm:-translate-x-8'
                    : 'sm:translate-x-0';

                return (
                  <button
                    key={concept.id}
                    onClick={() => onSelectConcept(concept)}
                    className={`group relative flex items-center gap-4 p-4 pr-5 rounded-xl border-3 border-[var(--border)] transition-all duration-150 w-full max-w-md text-left cursor-pointer hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(35,61,51,0.14)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] ${offsetClass} ${
                      isMastered
                        ? 'bg-[var(--tone-e1f1e9)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]'
                        : 'bg-[var(--surface)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]'
                    }`}
                  >
                    {/* Node Box Icon */}
                    <div
                      className={`w-11 h-11 rounded-lg border-2 border-[var(--border)] flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 transition-transform group-hover:scale-105 ${
                        isMastered
                          ? 'bg-[var(--lime)] text-[var(--ink)]'
                          : 'bg-[var(--bg)] text-[var(--ink)]'
                      }`}
                    >
                      {isMastered ? <Star className="w-5 h-5 fill-[var(--ink)] text-[var(--ink)]" /> : concept.categoryIcon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black font-space-grotesk text-[var(--ink)] tracking-tight group-hover:underline truncate">
                          {concept.term}
                        </span>
                        <span
                          className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border border-[var(--border)] shrink-0 ${
                            concept.difficulty === 'Beginner'
                              ? 'bg-[var(--lime)] text-[var(--ink)]'
                              : concept.difficulty === 'Intermediate'
                              ? 'bg-[var(--yellow)] text-[var(--ink)]'
                              : 'bg-[var(--tone-dec9cf)] text-[var(--ink)]'
                          }`}
                        >
                          {concept.difficulty}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-[var(--ink)]/75 truncate mt-0.5">
                        {concept.simpleOneLiner}
                      </p>
                    </div>

                    {/* Right Play Indicator */}
                    <div className="shrink-0 flex items-center gap-1.5">
                      {isMastered ? (
                        <span className="w-7 h-7 rounded-lg bg-[var(--lime)] border-2 border-[var(--border)] flex items-center justify-center shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
                          <CheckCircle2 className="w-4 h-4 text-[var(--ink)]" />
                        </span>
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] group-hover:bg-[var(--lime)] flex items-center justify-center text-[var(--ink)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-colors">
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
