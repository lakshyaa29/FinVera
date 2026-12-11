'use client';

import React, { useState } from 'react';
import { CONCEPT_COMPARISONS } from '../../data/glossaryData';
import { Scale, Sparkles } from 'lucide-react';

export function ComparisonSection() {
  const [activeComparisonId, setActiveComparisonId] = useState<string>(CONCEPT_COMPARISONS[0].id);

  const activeComparison =
    CONCEPT_COMPARISONS.find((c) => c.id === activeComparisonId) || CONCEPT_COMPARISONS[0];

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="nb-sticker bg-[var(--yellow)] text-[var(--ink)]">
              <Scale className="w-3.5 h-3.5 text-[var(--ink)]" />
              HEAD-TO-HEAD BATTLE
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] mt-1">
            Commonly Confused Financial Concepts
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-0.5">
            Clear, side-by-side breakdowns to help you make informed real-world decisions.
          </p>
        </div>
      </div>

      {/* Comparison Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CONCEPT_COMPARISONS.map((comp) => {
          const isSelected = activeComparisonId === comp.id;
          return (
            <button
              key={comp.id}
              onClick={() => setActiveComparisonId(comp.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-space-grotesk font-black whitespace-nowrap transition-all flex items-center gap-2 shrink-0 border-2 border-[var(--border)] cursor-pointer ${
                isSelected
                  ? 'bg-[var(--yellow)] text-[var(--ink)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)] -translate-y-0.5'
                  : 'bg-[var(--surface)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:bg-[var(--bg)]'
              }`}
            >
              <span>{comp.title}</span>
              {comp.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-mono font-bold border border-[var(--border)] ${
                    isSelected
                      ? 'bg-[var(--surface)] text-[var(--ink)]'
                      : 'bg-[var(--lime)] text-[var(--ink)]'
                  }`}
                >
                  {comp.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Side by Side Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Concept A */}
        <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-4 relative">
          <div>
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[var(--ink)] px-2 py-0.5 rounded bg-[var(--blue)] text-[var(--on-primary)] border-2 border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
              {activeComparison.conceptA.tag}
            </span>
            <h4 className="text-xl font-black font-space-grotesk text-[var(--ink)] mt-2">
              {activeComparison.conceptA.name}
            </h4>
            <p className="text-xs font-medium text-[var(--ink)]/80 mt-1 leading-relaxed">
              {activeComparison.conceptA.description}
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t-2 border-[var(--border)] text-xs">
            <div>
              <span className="text-[11px] font-bold text-[var(--muted)] block mb-0.5 uppercase tracking-wide font-mono">Best For:</span>
              <p className="text-[var(--ink)] font-bold">{activeComparison.conceptA.bestFor}</p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-[var(--muted)] block mb-0.5 uppercase tracking-wide font-mono">Risk Factor:</span>
              <p className="text-[var(--ink)] font-medium">{activeComparison.conceptA.risk}</p>
            </div>

            <div className="p-3 rounded-lg bg-[var(--bg)] border-2 border-[var(--border)]">
              <span className="text-[10px] font-black text-[var(--ink)] uppercase font-mono block mb-1">
                Real-World Indian Example:
              </span>
              <p className="text-[11px] text-[var(--ink)] italic font-medium">{activeComparison.conceptA.example}</p>
            </div>
          </div>
        </div>

        {/* Concept B */}
        <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-4 relative">
          <div>
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[var(--ink)] px-2 py-0.5 rounded bg-[var(--lime)] border-2 border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
              {activeComparison.conceptB.tag}
            </span>
            <h4 className="text-xl font-black font-space-grotesk text-[var(--ink)] mt-2">
              {activeComparison.conceptB.name}
            </h4>
            <p className="text-xs font-medium text-[var(--ink)]/80 mt-1 leading-relaxed">
              {activeComparison.conceptB.description}
            </p>
          </div>

          <div className="space-y-3 pt-3 border-t-2 border-[var(--border)] text-xs">
            <div>
              <span className="text-[11px] font-bold text-[var(--muted)] block mb-0.5 uppercase tracking-wide font-mono">Best For:</span>
              <p className="text-[var(--ink)] font-bold">{activeComparison.conceptB.bestFor}</p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-[var(--muted)] block mb-0.5 uppercase tracking-wide font-mono">Risk Factor:</span>
              <p className="text-[var(--ink)] font-medium">{activeComparison.conceptB.risk}</p>
            </div>

            <div className="p-3 rounded-lg bg-[var(--bg)] border-2 border-[var(--border)]">
              <span className="text-[10px] font-black text-[var(--ink)] uppercase font-mono block mb-1">
                Real-World Indian Example:
              </span>
              <p className="text-[11px] text-[var(--ink)] italic font-medium">{activeComparison.conceptB.example}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Line Verdict Neo-Brutalist Box */}
      <div className="p-5 rounded-xl bg-[var(--yellow)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-[var(--ink)] shrink-0 mt-0.5" />
        <div>
          <h5 className="text-xs font-black uppercase tracking-wider text-[var(--ink)] font-mono">
            The FinVera Rule of Thumb
          </h5>
          <p className="text-xs sm:text-sm font-bold text-[var(--ink)] mt-1 leading-relaxed">
            {activeComparison.verdict}
          </p>
        </div>
      </div>
    </div>
  );
}
