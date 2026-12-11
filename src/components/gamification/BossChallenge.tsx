import React, { useState } from 'react';
import { useUserState } from '../../context/UserStateContext';

interface BossRequirement {
  id: string;
  name: string;
  targetValue: number;
  condition: 'min' | 'max' | 'exact';
  currentValue: number;
}

interface BossChallengeProps {
  title: string;
  scenario: string;
  initialCapital: number;
  allocations: { id: string; name: string; default: number; min: number; max: number }[];
  rules: { eval: (allocations: Record<string, number>) => boolean; errorMessage: string }[];
  onComplete?: () => void;
}

export function BossChallenge({ title, scenario, initialCapital, allocations, rules, onComplete }: BossChallengeProps) {
  const [allocationValues, setAllocationValues] = useState<Record<string, number>>(
    allocations.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.default }), {})
  );

  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const { addMicroXp } = useUserState();

  const totalAllocated = Object.values(allocationValues).reduce((a, b) => a + b, 0);
  const remaining = initialCapital - totalAllocated;

  const handleSliderChange = (id: string, val: number) => {
    setAllocationValues((prev) => {
      const next = { ...prev, [id]: val };
      const nextTotal = Object.values(next).reduce((a, b) => a + b, 0);
      if (nextTotal > initialCapital) {
        return prev; // Prevent exceeding capital
      }
      return next;
    });
    setFeedback(null);
  };

  const handleSubmit = () => {
    if (remaining > 0) {
      setFeedback('You have unallocated funds. Give every rupee a job!');
      return;
    }

    for (let rule of rules) {
      if (!rule.eval(allocationValues)) {
        setFeedback(rule.errorMessage);
        addMicroXp(0, 'wrong_answer');
        return;
      }
    }

    // Success!
    setFeedback('Excellent allocation! You have successfully completed the boss challenge.');
    setIsSuccess(true);
    addMicroXp(100, 'correct_answer');

    setTimeout(() => {
      if (onComplete) onComplete();
    }, 3000);
  };

  return (
    <div className="p-8 rounded-xl bg-[var(--ink)] text-[var(--surface)] border-4 border-[var(--yellow)] shadow-[6px_6px_0px_var(--yellow)] w-full">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">👹</span>
        <h3 className="font-display font-black text-2xl uppercase tracking-wider text-[var(--warning)]">
          {title}
        </h3>
      </div>

      <p className="text-sm font-medium leading-relaxed mb-6 text-gray-300">
        {scenario}
      </p>

      <div className="bg-[var(--tone-2b2b2b)] rounded-lg p-4 mb-6 border-2 border-dashed border-gray-500">
        <div className="flex justify-between items-center">
          <span className="font-display font-bold uppercase tracking-wider text-sm">Remaining Funds</span>
          <span className={`font-mono font-black text-xl ${remaining === 0 ? 'text-[var(--positive)]' : 'text-[var(--warning)]'}`}>
            ₹{remaining.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {allocations.map((alloc) => (
          <div key={alloc.id} className="space-y-2">
            <div className="flex justify-between text-sm font-bold font-display uppercase tracking-wider">
              <span>{alloc.name}</span>
              <span className="font-mono">₹{allocationValues[alloc.id].toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={alloc.min}
              max={alloc.max}
              step={500}
              value={allocationValues[alloc.id]}
              onChange={(e) => handleSliderChange(alloc.id, parseInt(e.target.value))}
              disabled={isSuccess}
              className="w-full accent-[var(--warning)]"
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={isSuccess}
        className={`w-full py-4 mt-8 rounded-lg font-display font-black text-lg uppercase tracking-wider transition-all border-2 border-[var(--border)] ${
          isSuccess
            ? 'bg-[var(--lime)] text-[var(--ink)] opacity-80 cursor-not-allowed'
            : 'bg-[var(--yellow)] text-[var(--ink)] hover:bg-[var(--tone-ffe373)] hover:-translate-y-1'
        }`}
      >
        {isSuccess ? 'Challenge Beaten!' : 'Submit Plan'}
      </button>

      {feedback && (
        <div className={`mt-4 p-4 rounded-lg font-bold text-sm text-center ${isSuccess ? 'bg-[var(--tone-153215)] text-[var(--positive)] border-2 border-[var(--lime)]' : 'bg-[var(--tone-3a1616)] text-[var(--negative)] border-2 border-[var(--coral)]'}`}>
          {feedback}
        </div>
      )}
    </div>
  );
}
