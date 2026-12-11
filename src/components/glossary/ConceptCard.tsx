'use client';

import React from 'react';
import { PlayableConcept, ConceptMasteryStatus } from '../../types';
import { ArrowRight, Star } from 'lucide-react';

interface ConceptCardProps {
  concept: PlayableConcept;
  status: ConceptMasteryStatus;
  onSelect: (concept: PlayableConcept) => void;
}

export function ConceptCard({ concept, status, onSelect }: ConceptCardProps) {
  const isMastered = status === 'mastered';

  return (
    <div
      onClick={() => onSelect(concept)}
      className={`group cursor-pointer p-5 rounded-xl border-3 border-[var(--border)] transition-all duration-150 flex flex-col justify-between space-y-4 hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(35,61,51,0.14)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_rgba(35,61,51,0.14)] ${
        isMastered
          ? 'bg-[var(--tone-f2fbe8)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]'
          : 'bg-[var(--surface)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]'
      }`}
    >
      <div className="space-y-3">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg w-8 h-8 rounded-lg bg-[var(--bg)] border-2 border-[var(--border)] flex items-center justify-center shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
              {concept.categoryIcon}
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
              {concept.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`text-[10px] font-mono font-black px-2 py-0.5 rounded border border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)] ${
                concept.difficulty === 'Beginner'
                  ? 'bg-[var(--lime)] text-[var(--ink)]'
                  : concept.difficulty === 'Intermediate'
                  ? 'bg-[var(--yellow)] text-[var(--ink)]'
                  : 'bg-[var(--tone-dec9cf)] text-[var(--ink)]'
              }`}
            >
              {concept.difficulty}
            </span>

            {isMastered && (
              <span className="flex items-center gap-1 text-[10px] font-mono font-black px-2 py-0.5 rounded bg-[var(--yellow)] text-[var(--ink)] border border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
                <Star className="w-3 h-3 fill-[var(--ink)] text-[var(--ink)]" />
                <span>MASTERED</span>
              </span>
            )}
          </div>
        </div>

        {/* Term Name */}
        <div>
          <h3 className="text-base sm:text-lg font-black font-space-grotesk text-[var(--ink)] tracking-tight group-hover:underline">
            {concept.term}
          </h3>
          <p className="text-xs font-medium text-[var(--ink)]/80 mt-1 leading-relaxed line-clamp-2">
            &ldquo;{concept.simpleOneLiner}&rdquo;
          </p>
        </div>

        {/* Character Story Snippet */}
        {concept.characterScenario && (
          <div className="p-2.5 rounded-lg bg-[var(--bg)] border-2 border-[var(--border)] text-[11px] font-medium text-[var(--ink)] flex items-center gap-2">
            <span className="text-base">{concept.characterScenario.avatar}</span>
            <span className="truncate"><strong>{concept.characterScenario.name}</strong>&apos;s story inside</span>
          </div>
        )}
      </div>

      {/* Footer Actions & Status */}
      <div className="pt-3 border-t-2 border-[var(--border)] flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-[var(--ink)]">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--lime)] border border-[var(--border)]" />
          <span>4 Stages</span>
          <span className="text-[var(--ink)]/40">•</span>
          <span className="text-[var(--ink)] bg-[var(--yellow)] px-1 py-0.2 rounded border border-[var(--border)]">+75 XP</span>
        </div>

        <button
          type="button"
          className="px-3 py-1.5 rounded-lg font-space-grotesk font-black text-xs bg-[var(--lime)] text-[var(--ink)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] group-hover:bg-[var(--yellow)] transition-colors flex items-center gap-1"
        >
          <span>PLAY</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
