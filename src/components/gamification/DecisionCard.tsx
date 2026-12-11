import React, { useState } from 'react';
import { useUserState } from '../../context/UserStateContext';

interface DecisionChoice {
  text: string;
  explanation: string;
  isOptimal?: boolean;
}

interface DecisionCardProps {
  title: string;
  scenario: string;
  choices: DecisionChoice[];
  onComplete?: () => void;
}

export function DecisionCard({ title, scenario, choices, onComplete }: DecisionCardProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const { addMicroXp } = useUserState();

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return; // Prevent multiple clicks
    setSelectedIdx(idx);

    const choice = choices[idx];
    const { xpAwarded, comboBonus } = addMicroXp(
      choice.isOptimal ? 15 : 5,
      choice.isOptimal ? 'correct_answer' : 'wrong_answer'
    );

    // Optional callback for parent to advance lesson
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 2000);
  };

  return (
    <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] w-full">
      <h3 className="font-display font-black text-xl text-[var(--ink)] mb-2 uppercase">
        {title}
      </h3>
      <p className="text-sm font-medium text-[var(--ink)] leading-relaxed mb-6">
        {scenario}
      </p>

      <div className="space-y-3">
        {choices.map((choice, idx) => {
          const isSelected = selectedIdx === idx;
          const isRevealed = selectedIdx !== null;

          let btnClass = 'bg-[var(--surface-raised)] hover:bg-[var(--surface)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]';
          if (isRevealed) {
            if (isSelected && choice.isOptimal) {
              btnClass = 'bg-[var(--lime)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5';
            } else if (isSelected && !choice.isOptimal) {
              btnClass = 'bg-[var(--coral)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5';
            } else if (choice.isOptimal) {
              btnClass = 'bg-[var(--mint-light)] border-dashed border-[var(--border)] text-[var(--ink)]'; // Highlight what they should have picked
            } else {
              btnClass = 'bg-[var(--tone-f3f4f6)] opacity-50 shadow-none';
            }
          }

          return (
            <div key={idx} className="space-y-2">
              <button
                onClick={() => handleSelect(idx)}
                disabled={isRevealed}
                className={`w-full text-left p-4 rounded-lg border-2 border-[var(--border)] transition-all text-sm font-display font-bold flex items-center justify-between gap-3 ${btnClass}`}
              >
                <span>{choice.text}</span>
                {isSelected && (
                  <span className="font-mono text-xs font-black">
                    {choice.isOptimal ? '+15 XP' : '+5 XP'}
                  </span>
                )}
              </button>

              {isSelected && (
                <div
                  className={`p-4 rounded-lg border-2 border-[var(--border)] text-sm leading-relaxed mt-2 animate-in fade-in slide-in-from-top-2 ${
                    choice.isOptimal
                      ? 'bg-[var(--mint-light)] text-[var(--ink)]'
                      : 'bg-[var(--coral-light)] text-[var(--ink)]'
                  }`}
                >
                  <span className="font-black font-display uppercase tracking-wider block mb-1">
                    {choice.isOptimal ? 'Great Choice' : 'Financial Reality'}
                  </span>
                  {choice.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
