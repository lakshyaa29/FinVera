'use client';

import React, { useState, useEffect } from 'react';
import { DailyFinanceChallenge } from '../../types';
import { useUserState } from '../../context/UserStateContext';
import { Flame, CheckCircle2, XCircle, Sparkles, Award } from 'lucide-react';

interface DailyChallengeBannerProps {
  challenge: DailyFinanceChallenge;
}

export function DailyChallengeBanner({ challenge }: DailyChallengeBannerProps) {
  const { awardGlossaryXp } = useUserState();
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [hasClaimedXp, setHasClaimedXp] = useState(false);

  // Check localStorage for today's challenge completion
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const key = `finvera_daily_challenge_${challenge.id}_${today}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSelectedOptionId(parsed.selectedId);
        setIsAnswered(true);
        setIsCorrect(parsed.isCorrect);
        setHasClaimedXp(true);
      } catch {
        // ignore parse error
      }
    }
  }, [challenge.id]);

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    const option = challenge.options.find((o) => o.id === optionId);
    if (!option) return;

    setSelectedOptionId(optionId);
    setIsAnswered(true);
    const correct = option.isCorrect;
    setIsCorrect(correct);

    const today = new Date().toISOString().split('T')[0];
    const key = `finvera_daily_challenge_${challenge.id}_${today}`;
    localStorage.setItem(key, JSON.stringify({ selectedId: optionId, isCorrect: correct }));

    if (correct && !hasClaimedXp) {
      awardGlossaryXp(challenge.id, 'daily-challenge', challenge.xpReward);
      setHasClaimedXp(true);
    }
  };

  const selectedOption = challenge.options.find((o) => o.id === selectedOptionId);

  return (
    <div className="relative overflow-hidden rounded-xl bg-[var(--tone-f4efe5)] border-3 border-[var(--border)] p-5 sm:p-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
      <div className="relative z-10 space-y-4">
        {/* Banner Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--yellow)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] font-black text-[var(--ink)]">
              <Flame className="w-5 h-5 fill-[var(--ink)]" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                  DAILY DILEMMA CHALLENGE
                </span>
                <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded bg-[var(--lime)] text-[var(--ink)] border border-[var(--border)]">
                  +{challenge.xpReward} XP
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black font-space-grotesk text-[var(--ink)] tracking-tight">
                {challenge.title}
              </h3>
            </div>
          </div>

          {isAnswered && (
            <span
              className={`text-xs font-black font-space-grotesk px-3 py-1 rounded-lg border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] flex items-center gap-1.5 ${
                isCorrect
                  ? 'bg-[var(--lime)] text-[var(--ink)]'
                  : 'bg-[var(--tone-dec9cf)] text-[var(--ink)]'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[var(--ink)]" />
                  <span>SOLVED (+{challenge.xpReward} XP)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-[var(--ink)]" />
                  <span>LEARNED FOR TOMORROW</span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Question text */}
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-bold text-[var(--ink)] leading-relaxed">
            {challenge.question}
          </p>
          {challenge.context && (
            <p className="text-[11px] text-[var(--muted)] font-medium italic">Context: {challenge.context}</p>
          )}
        </div>

        {/* Option buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {challenge.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let btnStyle = 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_rgba(35,61,51,0.14)]';

            if (isAnswered) {
              if (opt.isCorrect) {
                btnStyle = 'bg-[var(--lime)] border-[var(--border)] text-[var(--ink)] font-black shadow-[3px_3px_0px_rgba(35,61,51,0.14)]';
              } else if (isSelected) {
                btnStyle = 'bg-[var(--tone-dec9cf)] border-[var(--border)] text-[var(--ink)] font-bold shadow-[2px_2px_0px_rgba(35,61,51,0.14)]';
              } else {
                btnStyle = 'bg-[var(--bg)] border-[var(--border)]/40 text-[var(--muted)] opacity-60';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                disabled={isAnswered}
                className={`p-3 rounded-lg border-2 text-left text-xs transition-all flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
              >
                <span className="font-mono font-black uppercase text-[10px] w-5 h-5 rounded bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)] flex items-center justify-center shrink-0 mt-0.5">
                  {opt.id}
                </span>
                <span className="leading-snug font-medium">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation Banner when answered */}
        {isAnswered && selectedOption && (
          <div
            className={`p-3.5 rounded-lg border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] text-xs leading-relaxed flex items-start gap-2.5 ${
              isCorrect
                ? 'bg-[var(--tone-e1f1e9)] text-[var(--ink)]'
                : 'bg-[var(--surface)] text-[var(--ink)]'
            }`}
          >
            {isCorrect ? (
              <Sparkles className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            ) : (
              <Award className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-black font-space-grotesk mb-0.5">
                {isCorrect ? '🎉 Correct Answer!' : '💡 Educational Takeaway:'}
              </p>
              <p className="text-[11px] font-medium text-[var(--ink)]/80">{selectedOption.explanation}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
