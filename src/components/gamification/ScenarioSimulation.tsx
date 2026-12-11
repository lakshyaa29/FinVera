import React, { useState } from 'react';
import { useUserState } from '../../context/UserStateContext';

interface ScenarioSimulationProps {
  title: string;
  initialState: string;
  event: string;
  choices: {
    text: string;
    consequence: string;
    isOptimal: boolean;
  }[];
  onComplete?: () => void;
}

export function ScenarioSimulation({ title, initialState, event, choices, onComplete }: ScenarioSimulationProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const { addMicroXp } = useUserState();

  const handleChoice = (idx: number) => {
    setSelectedIdx(idx);
    const choice = choices[idx];
    addMicroXp(choice.isOptimal ? 20 : 5, choice.isOptimal ? 'correct_answer' : 'wrong_answer');

    setTimeout(() => {
      if (onComplete) onComplete();
    }, 3000);
  };

  return (
    <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] w-full">
      <div className="flex items-center gap-2 mb-4">
        <span className="nb-tag bg-[var(--lavender)] text-[var(--ink)]">SIMULATION</span>
        <h3 className="font-display font-black text-xl text-[var(--ink)] uppercase">
          {title}
        </h3>
      </div>

      <div className="bg-[var(--surface-raised)] p-4 rounded-lg border-2 border-[var(--border)] mb-4">
        <p className="text-sm font-bold text-[var(--muted)] mb-1">CURRENT SITUATION</p>
        <p className="font-medium text-[var(--ink)]">{initialState}</p>
      </div>

      <div className="bg-[var(--coral-light)] p-4 rounded-lg border-2 border-[var(--coral)] mb-6">
        <p className="text-sm font-bold text-[var(--negative)] mb-1">⚡ UNEXPECTED EVENT</p>
        <p className="font-black text-lg text-[var(--ink)] leading-tight">{event}</p>
      </div>

      <p className="font-display font-black text-sm uppercase mb-3">What do you do?</p>

      <div className="space-y-3">
        {choices.map((choice, idx) => {
          const isSelected = selectedIdx === idx;
          const isRevealed = selectedIdx !== null;

          return (
            <div key={idx}>
              <button
                onClick={() => handleChoice(idx)}
                disabled={isRevealed}
                className={`w-full text-left p-4 rounded-lg border-2 border-[var(--border)] transition-all text-sm font-display font-bold flex items-center justify-between gap-3 ${
                  isRevealed
                    ? isSelected
                      ? 'bg-[var(--ink)] text-[var(--surface)]'
                      : 'bg-[var(--tone-f3f4f6)] text-gray-400 opacity-50'
                    : 'bg-[var(--surface-raised)] hover:bg-[var(--surface)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:-translate-y-0.5'
                }`}
              >
                <span>{choice.text}</span>
              </button>

              {isSelected && (
                <div className="mt-3 p-4 bg-[var(--mint-light)] border-2 border-[var(--border)] rounded-lg animate-in slide-in-from-top-2">
                  <p className="font-bold text-xs uppercase text-[var(--muted)] mb-1">CONSEQUENCE</p>
                  <p className="text-sm text-[var(--ink)] font-medium">{choice.consequence}</p>
                  <div className="mt-3 inline-block px-2 py-1 bg-[var(--lime)] border-2 border-[var(--border)] rounded text-xs font-black">
                    {choice.isOptimal ? '+20 XP (Optimal)' : '+5 XP (Experience Gained)'}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
