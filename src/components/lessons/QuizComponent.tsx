'use client';

import React, { useState } from 'react';
import { QuizQuestion } from '../../types';
import { ArrowRight } from 'lucide-react';

interface QuizComponentProps {
  questions: QuizQuestion[];
  onComplete: (allCorrect: boolean, answers: number[]) => Promise<void>;
}

export function QuizComponent({ questions, onComplete }: QuizComponentProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const isCorrect = selectedOption === currentQ.correctIndex;
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswerSubmitted(true);
    setUserAnswers((prev) => [...prev, selectedOption]);
  };

  const handleNext = async () => {
    if (isSaving) return;
    if (isLastQuestion) {
      const finalAnswers = [...userAnswers];
      const allPassed = questions.every((q, idx) => finalAnswers[idx] === q.correctIndex);
      setIsSaving(true);
      setSaveError('');
      try { await onComplete(allPassed, finalAnswers); }
      catch (error) { setSaveError((error as Error).message || 'Your check could not be saved. Please retry.'); }
      finally { setIsSaving(false); }
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    }
  };

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      {/* Quiz Progress Header */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-[var(--border)] mb-6">
        <div>
          <span className="nb-tag bg-[var(--yellow)] text-[var(--ink)] mb-1">
            KNOWLEDGE CHECK
          </span>
          <h4 className="font-display font-black text-lg text-[var(--ink)]">
            QUESTION {currentIndex + 1} OF {questions.length}
          </h4>
        </div>

        {/* Step Indicator Pills */}
        <div className="flex items-center gap-1.5">
          {questions.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded border-2 border-[var(--border)] transition-all ${
                idx === currentIndex
                  ? 'bg-[var(--lime)] scale-110 shadow-[1px_1px_0px_rgba(35,61,51,0.14)]'
                  : idx < currentIndex
                  ? 'bg-[var(--ink)]'
                  : 'bg-[var(--muted-light)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question Text */}
      <h3 className="font-display font-black text-lg sm:text-xl text-[var(--ink)] mb-6 leading-snug">
        {currentQ.question}
      </h3>

      {/* Options List */}
      <div className="space-y-3 mb-6">
        {currentQ.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          let buttonClass = 'bg-[var(--surface)] hover:bg-[var(--surface-raised)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]';

          if (isAnswerSubmitted) {
            if (idx === currentQ.correctIndex) {
              buttonClass = 'bg-[var(--lime)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5 font-bold';
            } else if (isSelected && !isCorrect) {
              buttonClass = 'bg-[var(--coral)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5 font-bold';
            } else {
              buttonClass = 'bg-[var(--bg)] opacity-50 shadow-none';
            }
          } else if (isSelected) {
            buttonClass = 'bg-[var(--yellow)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5 font-bold';
          }

          return (
            <button
              key={idx}
              onClick={() => !isAnswerSubmitted && setSelectedOption(idx)}
              disabled={isAnswerSubmitted}
              className={`w-full text-left p-4 rounded-lg border-2 border-[var(--border)] transition-all text-xs sm:text-sm flex items-center justify-between gap-3 cursor-pointer ${buttonClass}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded border-2 border-[var(--border)] flex items-center justify-center font-display font-black text-xs shrink-0 ${
                    isSelected
                      ? 'bg-[var(--ink)] text-[var(--on-primary)]'
                      : 'bg-[var(--surface)] text-[var(--ink)]'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="font-display font-bold text-[var(--ink)]">{option}</span>
              </div>

              {isAnswerSubmitted && idx === currentQ.correctIndex && (
                <span className="font-mono text-xs font-black text-[var(--ink)] bg-[var(--surface)] px-2 py-0.5 rounded border border-[var(--border)]">
                  ✓ CORRECT
                </span>
              )}
              {isAnswerSubmitted && isSelected && !isCorrect && (
                <span className="font-mono text-xs font-black text-[var(--ink)] bg-[var(--surface)] px-2 py-0.5 rounded border border-[var(--border)]">
                  ✕ INCORRECT
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Banner Upon Submit */}
      {isAnswerSubmitted && (
        <div
          className={`p-4 rounded-lg border-2 border-[var(--border)] mb-6 text-xs sm:text-sm leading-relaxed shadow-[3px_3px_0px_rgba(35,61,51,0.14)] animate-in fade-in duration-100 ${
            isCorrect
              ? 'bg-[var(--mint-light)]'
              : 'bg-[var(--coral-light)]'
          }`}
        >
          <div className="flex items-center gap-1.5 font-display font-black text-sm mb-1 text-[var(--ink)]">
            {isCorrect ? (
              <span>✓ Well done! That is correct.</span>
            ) : (
              <span>✕ Review the concept:</span>
            )}
          </div>
          <p className="text-[var(--ink)] font-medium mt-1">{currentQ.explanation}</p>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex items-center justify-end">
        {!isAnswerSubmitted ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selectedOption === null}
            className={`nb-btn ${
              selectedOption !== null
                ? 'nb-btn-primary'
                : 'bg-[var(--muted-light)] text-[var(--muted)] border-2 border-[var(--border)] shadow-none cursor-not-allowed'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={isSaving}
            className="nb-btn nb-btn-primary"
          >
            <span>{isSaving ? 'Saving your check…' : isLastQuestion ? 'Complete Lesson' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        )}
      </div>
      {saveError && <p role="alert" className="mt-3 text-sm text-red-700">{saveError}</p>}
    </div>
  );
}
