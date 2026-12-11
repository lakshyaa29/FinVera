import React, { useState, useEffect } from 'react';
import { useUserState } from '../../context/UserStateContext';
import { Clock } from 'lucide-react';

interface QuickFireQuestion {
  question: string;
  options: { text: string; isCorrect: boolean }[];
}

interface QuickFireProps {
  title: string;
  questions: QuickFireQuestion[];
  onComplete?: () => void;
}

export function QuickFire({ title, questions, onComplete }: QuickFireProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const { addMicroXp } = useUserState();

  useEffect(() => {
    if (isFinished) return;
    if (timeLeft <= 0) {
      setIsFinished(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isFinished]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((s) => s + 1);
      addMicroXp(10, 'correct_answer');
    } else {
      addMicroXp(0, 'wrong_answer');
    }

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((c) => c + 1);
    } else {
      setIsFinished(true);
      if (onComplete) onComplete();
    }
  };

  if (isFinished) {
    return (
      <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] text-center w-full">
        <h3 className="font-display font-black text-xl text-[var(--ink)] mb-4 uppercase">
          {title} Completed!
        </h3>
        <div className="text-4xl mb-4">{score} / {questions.length}</div>
        <p className="text-sm font-medium text-[var(--muted)]">
          You earned {score * 10} XP from base answers + combo bonuses!
        </p>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] w-full relative overflow-hidden">
      <div className="absolute top-0 left-0 h-1 bg-[var(--ink)] transition-all" style={{ width: `${(timeLeft / 30) * 100}%` }} />

      <div className="flex justify-between items-center mb-6">
        <h3 className="font-display font-black text-lg text-[var(--ink)] uppercase">
          {title} ({currentIdx + 1}/{questions.length})
        </h3>
        <div className="flex items-center gap-1 font-mono font-bold text-[var(--negative)]">
          <Clock className="w-4 h-4" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <p className="text-lg font-bold text-[var(--ink)] leading-tight mb-6 min-h-[3rem]">
        {currentQ.question}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt.isCorrect)}
            className="p-4 rounded-lg border-2 border-[var(--border)] bg-[var(--surface-raised)] hover:bg-[var(--surface)] hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_rgba(35,61,51,0.14)] transition-all text-sm font-display font-bold text-center"
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
