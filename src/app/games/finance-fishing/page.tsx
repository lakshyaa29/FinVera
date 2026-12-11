'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { AppShell } from '../../../components/layout/AppShell';
import { ArrowLeft, Fish, Check, X, RefreshCw } from 'lucide-react';
import { useUserState } from '../../../context/UserStateContext';
import { FISHING_DATA, FishingQuestion } from './gameData';

export default function FinanceFishingPage() {
  const { addMicroXp } = useUserState();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<FishingQuestion[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  // Game state
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOption, setSelectedOption] = useState<{text: string, isCorrect: boolean} | null>(null);
  const [gameOver, setGameOver] = useState(false);

  // Initialize questions
  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    // Shuffle questions and pick 5
    const shuffled = [...FISHING_DATA].sort(() => 0.5 - Math.random()).slice(0, 5);
    setQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setGameOver(false);
    resetRound();
  };

  const resetRound = () => {
    setIsPaused(false);
    setSelectedOption(null);
  };

  const currentQ = questions[currentQuestionIndex];

  // Randomize fish starting positions and speeds (using useMemo to avoid re-rendering jumping)
  const fishConfigs = useMemo(() => {
    if (!currentQ) return [];

    // Sort options randomly so they don't always appear in the same order
    const options = [...currentQ.options].sort(() => 0.5 - Math.random());

    return options.map((opt, i) => {
      const top = 20 + Math.random() * 50; // percentage
      const duration = 15 + Math.random() * 15; // 15-30 seconds to cross screen
      const delay = Math.random() * -10; // negative delay so some start on screen
      const direction = i % 2 === 0 ? 1 : -1; // 1 = left to right, -1 = right to left

      return {
        ...opt,
        top,
        duration,
        delay,
        direction,
        id: `fish-${i}`
      };
    });
  }, [currentQ]);

  const handleFishClick = (option: {text: string, isCorrect: boolean}) => {
    if (isPaused) return; // Prevent double clicking

    setIsPaused(true);
    setSelectedOption(option);

    if (option.isCorrect) {
      setScore(s => s + 10);
      setStreak(s => s + 1);
      addMicroXp(15, 'correct_answer');
    } else {
      setStreak(0);
      addMicroXp(5, 'wrong_answer');
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
      resetRound();
    } else {
      setGameOver(true);
      addMicroXp(50, 'game_complete');
    }
  };

  if (questions.length === 0) return null;

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto pb-12">
        <div className="flex items-center gap-4 pb-6 px-4">
          <Link href="/games" className="p-2 bg-[var(--surface)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all">
            <ArrowLeft className="w-5 h-5 text-[var(--ink)]" />
          </Link>
          <div className="flex-1">
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink)]">
              Finance Fishing
            </h1>
          </div>

          <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-lg px-3 py-1 font-mono font-bold text-sm flex items-center gap-2">
            <span>Score: {score}</span>
            {streak > 1 && <span className="text-[var(--tone-dec9cf)]">🔥 {streak}</span>}
          </div>
        </div>

        {gameOver ? (
          <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl shadow-[8px_8px_0px_rgba(35,61,51,0.14)] p-8 text-center max-w-md mx-auto">
            <div className="w-20 h-20 bg-[var(--tone-abc8d1)] rounded-full border-3 border-[var(--border)] flex items-center justify-center mx-auto mb-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
              <Fish className="w-10 h-10 text-[var(--ink)] stroke-[2.5]" />
            </div>
            <h2 className="font-display font-black text-3xl text-[var(--ink)] mb-2">
              Round Complete!
            </h2>
            <p className="text-[var(--muted)] font-medium mb-6">
              You scored {score} points and caught some solid financial knowledge.
            </p>
            <div className="flex gap-3 w-full">
              <Link href="/games" className="flex-1 nb-btn nb-btn-white py-3 justify-center">
                Game Center
              </Link>
              <button onClick={initGame} className="flex-1 nb-btn nb-btn-blue py-3 justify-center">
                Play Again
              </button>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-[600px] border-3 border-[var(--border)] rounded-xl overflow-hidden bg-gradient-to-b from-[var(--tone-bde0fe)] to-[var(--tone-c0d5e0)] shadow-[6px_6px_0px_rgba(35,61,51,0.14)]">
            {/* Water texture / subtle movement */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--surface) 2px, transparent 2px)', backgroundSize: '30px 30px' }} />

            {/* Cloud Panel for Question */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-lg bg-[var(--surface)] border-3 border-[var(--border)] rounded-2xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)] z-20 text-center">
              <span className="text-[10px] font-mono font-bold bg-[var(--yellow)] px-2 py-1 border border-[var(--border)] rounded mb-2 inline-block">
                Question {currentQuestionIndex + 1} / {questions.length}
              </span>
              <h3 className="font-display font-black text-xl sm:text-2xl text-[var(--ink)] leading-tight">
                {currentQ.question}
              </h3>
            </div>

            {/* Fish Container */}
            <div className="absolute inset-0 overflow-hidden pt-[180px] pb-12">
              {fishConfigs.map((fish) => (
                <div
                  key={fish.id}
                  onClick={() => handleFishClick(fish)}
                  className={`absolute flex items-center gap-3 cursor-pointer group transition-all duration-300
                    ${isPaused && selectedOption?.text !== fish.text ? 'opacity-30 blur-sm scale-95' : 'opacity-100 hover:scale-105'}
                    ${isPaused && selectedOption?.text === fish.text ? 'z-30 scale-110' : 'z-10'}
                  `}
                  style={{
                    top: `${fish.top}%`,
                    left: fish.direction === 1 ? '-400px' : '100%',
                    // We use CSS animations defined in globals.css (we'll add them via inline style for safety here)
                    animation: `${fish.direction === 1 ? 'swimRight' : 'swimLeft'} ${fish.duration}s linear infinite`,
                    animationDelay: `${fish.delay}s`,
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                >
                  {/* Fish Body */}
                  <div className={`
                    relative px-4 py-3 border-3 border-[var(--border)] rounded-full shadow-[3px_3px_0px_rgba(35,61,51,0.14)] font-medium text-sm max-w-[200px] sm:max-w-[250px]
                    ${fish.direction === 1 ? 'pr-8 bg-[var(--surface-raised)]' : 'pl-8 bg-[var(--surface-raised)]'}
                    ${isPaused && selectedOption?.text === fish.text ? (fish.isCorrect ? 'bg-[var(--lime)]' : 'bg-[var(--tone-dec9cf)]') : ''}
                  `}>
                    {fish.text}

                    {/* Fish Tail */}
                    <div className={`absolute top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent ${fish.direction === 1 ? 'left-[-12px] border-r-[16px] border-r-[var(--ink)]' : 'right-[-12px] border-l-[16px] border-l-[var(--ink)]'}`}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Post-answer feedback modal */}
            {isPaused && selectedOption && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-40 flex items-center justify-center p-4">
                <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl w-full max-w-md shadow-[6px_6px_0px_rgba(35,61,51,0.14)] p-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-lg border-2 border-[var(--border)] flex items-center justify-center shadow-[2px_2px_0px_rgba(35,61,51,0.14)]
                      ${selectedOption.isCorrect ? 'bg-[var(--lime)]' : 'bg-[var(--tone-dec9cf)]'}
                    `}>
                      {selectedOption.isCorrect ? (
                        <Check className="w-6 h-6 stroke-[3] text-[var(--ink)]" />
                      ) : (
                        <X className="w-6 h-6 stroke-[3] text-[var(--ink)]" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display font-black text-xl text-[var(--ink)]">
                        {selectedOption.isCorrect ? 'Great Catch!' : 'It Got Away!'}
                      </h3>
                      <p className="text-xs font-bold text-[var(--muted)]">
                        {selectedOption.isCorrect ? '+10 Points & +15 XP' : '+5 XP'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[var(--surface-raised)] p-4 border border-[var(--tone-cdd9d1)] rounded-lg mb-6">
                    <p className="text-sm font-medium text-[var(--ink)]">
                      {currentQ.explanation}
                    </p>
                  </div>

                  <button
                    onClick={nextQuestion}
                    className="w-full nb-btn nb-btn-black py-3 text-center flex justify-center"
                  >
                    {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Round'}
                  </button>
                </div>
              </div>
            )}

            {/* Inline styles for swimming animations */}
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes swimRight {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(100vw + 600px)); }
              }
              @keyframes swimLeft {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(-100vw - 600px)); }
              }
              @media (max-width: 640px) {
                @keyframes swimRight {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(calc(100vw + 400px)); }
                }
                @keyframes swimLeft {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(calc(-100vw - 400px)); }
                }
              }
            `}} />
          </div>
        )}
      </div>
    </AppShell>
  );
}
