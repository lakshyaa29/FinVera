'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PlayableConcept } from '../../types';
import { useUserState } from '../../context/UserStateContext';
import { VisualDemoViewer } from './VisualDemoViewer';
import { TryItSandbox } from './TryItSandbox';
import {
  X,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';

interface ConceptViewerModalProps {
  concept: PlayableConcept;
  isOpen: boolean;
  onClose: () => void;
  onNextConcept?: () => void;
  onConceptMastered: (conceptId: string) => void;
}

type StageNumber = 1 | 2 | 3 | 4;

export function ConceptViewerModal({
  concept,
  isOpen,
  onClose,
  onNextConcept,
  onConceptMastered,
}: ConceptViewerModalProps) {
  const { awardGlossaryXp } = useUserState();

  // Active Stage: 1 = Understand, 2 = Show Me, 3 = Try It, 4 = Test Me
  const [stage, setStage] = useState<StageNumber>(1);

  // Explanation Level: 'beginner' | 'normal' | 'deepDive'
  const [explanationLevel, setExplanationLevel] = useState<'beginner' | 'normal' | 'deepDive'>('beginner');

  // Quiz State
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [isQuizCorrect, setIsQuizCorrect] = useState(false);

  // Still Confused State
  const [showAnalogy, setShowAnalogy] = useState(false);

  // XP tracking for this session
  const [earnedXpStages, setEarnedXpStages] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const claimStageXp = (stageName: string, xpAmount: number) => {
    if (!earnedXpStages[stageName]) {
      setEarnedXpStages((prev) => ({ ...prev, [stageName]: true }));
      awardGlossaryXp(concept.id, stageName, xpAmount);
    }
  };

  const handleNextStage = (targetStage: StageNumber) => {
    if (stage === 1) claimStageXp('understand', 5);
    if (stage === 2) claimStageXp('visual', 10);
    if (stage === 3) claimStageXp('interactive', 10);
    setStage(targetStage);
  };

  const handleQuizAnswer = (idx: number) => {
    if (isQuizSubmitted) return;
    setSelectedQuizOption(idx);
    setIsQuizSubmitted(true);

    const isCorrect = concept.quiz.options[idx].isCorrect;
    setIsQuizCorrect(isCorrect);

    if (isCorrect) {
      claimStageXp('quiz', 20);
      claimStageXp('mastery', 30);
      onConceptMastered(concept.id);
    }
  };

  const handleRetryQuiz = () => {
    setSelectedQuizOption(null);
    setIsQuizSubmitted(false);
    setIsQuizCorrect(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[var(--scrim)]/80 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl shadow-[8px_8px_0px_rgba(35,61,51,0.14)] overflow-hidden flex flex-col my-auto max-h-[92vh]">
        {/* Top Stepper Bar */}
        <div className="bg-[var(--bg)] border-b-3 border-[var(--border)] px-5 sm:px-7 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl w-8 h-8 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] flex items-center justify-center shadow-[1px_1px_0px_rgba(35,61,51,0.14)]">
              {concept.categoryIcon}
            </span>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                {concept.category}
              </span>
              <h2 className="text-base sm:text-lg font-black font-space-grotesk text-[var(--ink)] tracking-tight leading-none">
                {concept.term}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] flex items-center justify-center hover:bg-[var(--tone-dec9cf)] text-[var(--ink)] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* 4-Stage Interactive Progress Bar */}
        <div className="bg-[var(--surface)] px-5 sm:px-7 pt-3 pb-3 border-b-2 border-[var(--border)]">
          <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono font-black mb-2">
            <button
              onClick={() => handleNextStage(1)}
              className={`py-1 rounded border-2 transition-all cursor-pointer ${
                stage === 1
                  ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                  : 'bg-[var(--bg)] text-[var(--muted)] border-transparent hover:border-[var(--border)]'
              }`}
            >
              1. UNDERSTAND
            </button>
            <button
              onClick={() => handleNextStage(2)}
              className={`py-1 rounded border-2 transition-all cursor-pointer ${
                stage === 2
                  ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                  : 'bg-[var(--bg)] text-[var(--muted)] border-transparent hover:border-[var(--border)]'
              }`}
            >
              2. SHOW ME
            </button>
            <button
              onClick={() => handleNextStage(3)}
              className={`py-1 rounded border-2 transition-all cursor-pointer ${
                stage === 3
                  ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                  : 'bg-[var(--bg)] text-[var(--muted)] border-transparent hover:border-[var(--border)]'
              }`}
            >
              3. TRY IT
            </button>
            <button
              onClick={() => handleNextStage(4)}
              className={`py-1 rounded border-2 transition-all cursor-pointer ${
                stage === 4
                  ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                  : 'bg-[var(--bg)] text-[var(--muted)] border-transparent hover:border-[var(--border)]'
              }`}
            >
              4. TEST ME
            </button>
          </div>

          <div className="w-full bg-[var(--muted-light)] border-2 border-[var(--border)] rounded-full h-2.5 overflow-hidden">
            <div
              style={{ width: `${(stage / 4) * 100}%` }}
              className="bg-[var(--lime)] h-full transition-all duration-200 border-r border-[var(--border)]"
            />
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* ========================================================= */}
          {/* STAGE 1: UNDERSTAND */}
          {/* ========================================================= */}
          {stage === 1 && (
            <div className="space-y-6">
              {/* Punchy One-Liner Box */}
              <div className="p-5 rounded-xl bg-[var(--tone-f4efe5)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                    THE 5-SECOND SUMMARY
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)]">
                    {concept.difficulty}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black font-space-grotesk text-[var(--ink)] leading-snug">
                  &ldquo;{concept.simpleOneLiner}&rdquo;
                </h3>
              </div>

              {/* Explain It Differently: 3 Difficulty Levels */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-black text-[var(--ink)] font-mono uppercase tracking-wider">
                    EXPLAIN IT DIFFERENTLY:
                  </span>
                  <div className="flex gap-1 p-1 rounded-lg bg-[var(--bg)] border-2 border-[var(--border)]">
                    <button
                      onClick={() => setExplanationLevel('beginner')}
                      className={`px-2.5 py-1 rounded text-xs font-space-grotesk font-black border transition-all cursor-pointer ${
                        explanationLevel === 'beginner'
                          ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]'
                          : 'bg-transparent text-[var(--muted)] border-transparent'
                      }`}
                    >
                      BEGINNER
                    </button>
                    <button
                      onClick={() => setExplanationLevel('normal')}
                      className={`px-2.5 py-1 rounded text-xs font-space-grotesk font-black border transition-all cursor-pointer ${
                        explanationLevel === 'normal'
                          ? 'bg-[var(--yellow)] text-[var(--ink)] border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]'
                          : 'bg-transparent text-[var(--muted)] border-transparent'
                      }`}
                    >
                      NORMAL
                    </button>
                    <button
                      onClick={() => setExplanationLevel('deepDive')}
                      className={`px-2.5 py-1 rounded text-xs font-space-grotesk font-black border transition-all cursor-pointer ${
                        explanationLevel === 'deepDive'
                          ? 'bg-[var(--tone-dec9cf)] text-[var(--ink)] border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]'
                          : 'bg-transparent text-[var(--muted)] border-transparent'
                      }`}
                    >
                      DEEP DIVE
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] text-xs font-medium text-[var(--ink)] leading-relaxed">
                  {concept.explanations[explanationLevel]}
                </div>
              </div>

              {/* Character Scenario */}
              {concept.characterScenario && (
                <div className="p-5 rounded-xl bg-[var(--bg)] border-3 border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)] space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{concept.characterScenario.avatar}</span>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                        REAL-LIFE INDIAN SCENARIO
                      </span>
                      <h4 className="text-sm font-black font-space-grotesk text-[var(--ink)]">
                        {concept.characterScenario.name}&apos;s Situation
                      </h4>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] text-xs text-[var(--ink)] leading-relaxed">
                    <p className="font-bold text-[var(--ink)] mb-1">
                      Story: {concept.characterScenario.story}
                    </p>
                    <p className="text-[var(--ink)]/80">
                      💡 Takeaway: {concept.characterScenario.takeaway}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* STAGE 2: SHOW ME (VISUAL DEMO) */}
          {/* ========================================================= */}
          {stage === 2 && (
            <div className="space-y-4">
              <VisualDemoViewer concept={concept} />
            </div>
          )}

          {/* ========================================================= */}
          {/* STAGE 3: TRY IT (INTERACTIVE SANDBOX) */}
          {/* ========================================================= */}
          {stage === 3 && (
            <div className="space-y-4">
              <TryItSandbox concept={concept} onActivityComplete={() => claimStageXp('interactive', 10)} />
            </div>
          )}

          {/* ========================================================= */}
          {/* STAGE 4: TEST ME (QUIZ) */}
          {/* ========================================================= */}
          {stage === 4 && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-[var(--tone-f4efe5)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                    CONCEPT MASTERY QUIZ
                  </span>
                  <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded bg-[var(--lime)] text-[var(--ink)] border border-[var(--border)]">
                    +50 XP ON COMPLETION
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black font-space-grotesk text-[var(--ink)]">
                  {concept.quiz.question}
                </h3>
              </div>

              {/* Quiz Options */}
              <div className="space-y-2.5">
                {concept.quiz.options.map((option, idx) => {
                  const isSelected = selectedQuizOption === idx;
                  let optionClass = 'bg-[var(--surface)] border-2 border-[var(--border)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:bg-[var(--bg)]';

                  if (isQuizSubmitted) {
                    if (option.isCorrect) {
                      optionClass = 'bg-[var(--lime)] border-2 border-[var(--border)] text-[var(--ink)] font-black shadow-[3px_3px_0px_rgba(35,61,51,0.14)]';
                    } else if (isSelected) {
                      optionClass = 'bg-[var(--tone-dec9cf)] border-2 border-[var(--border)] text-[var(--ink)] font-bold shadow-[2px_2px_0px_rgba(35,61,51,0.14)]';
                    } else {
                      optionClass = 'bg-[var(--bg)] border-2 border-[var(--border)]/40 text-[var(--muted)] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={isQuizSubmitted}
                      className={`w-full p-4 rounded-xl text-left text-xs transition-all flex items-start gap-3 cursor-pointer ${optionClass}`}
                    >
                      <span className="font-mono font-black text-xs w-6 h-6 rounded bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1 font-medium leading-relaxed">{option.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quiz Result Banner */}
              {isQuizSubmitted && (
                <div
                  className={`p-4 rounded-xl border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] text-xs flex items-center justify-between ${
                    isQuizCorrect
                      ? 'bg-[var(--tone-e1f1e9)] text-[var(--ink)]'
                      : 'bg-[var(--tone-eee3e7)] text-[var(--ink)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isQuizCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-[var(--ink)] shrink-0" />
                    ) : (
                      <HelpCircle className="w-6 h-6 text-[var(--ink)] shrink-0" />
                    )}
                    <div>
                      <p className="font-black font-space-grotesk text-sm">
                        {isQuizCorrect
                          ? '🎉 Correct! You Mastered this Concept!'
                          : 'Not quite. Review the explanation above.'}
                      </p>
                      <p className="text-[11px] font-medium text-[var(--ink)]/80 mt-0.5">
                        {isQuizCorrect
                          ? '+50 Total XP Earned & Concept Mastered!'
                          : 'Try again to master this concept.'}
                      </p>
                    </div>
                  </div>

                  {!isQuizCorrect && (
                    <button
                      onClick={handleRetryQuiz}
                      className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] text-[var(--ink)] font-black font-space-grotesk text-xs shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:bg-[var(--bg)] transition-colors cursor-pointer"
                    >
                      TRY AGAIN
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Connected Feature Promotion (If Mastered or Stage 4) */}
          {concept.relatedFeature && (
            <div className="p-4 rounded-xl bg-[var(--bg)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[var(--ink)]" />
                <span className="text-[var(--ink)] font-bold">Ready to put this into practice?</span>
              </div>
              <Link
                href={concept.relatedFeature.href}
                className="font-black font-space-grotesk text-[var(--ink)] bg-[var(--lime)] px-3 py-1 rounded border-2 border-[var(--border)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)] hover:bg-[var(--yellow)] flex items-center gap-1 transition-colors"
              >
                <span>{concept.relatedFeature.label}</span>
                <ArrowRight className="w-3 h-3 stroke-[3]" />
              </Link>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[var(--bg)] border-t-3 border-[var(--border)] px-5 sm:px-7 py-3.5 flex items-center justify-between">
          {/* Still Confused Button */}
          <button
            onClick={() => setShowAnalogy(!showAnalogy)}
            className="text-xs font-black font-space-grotesk text-[var(--ink)] hover:underline flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-[var(--ink)]" />
            <span>😵 Still confused?</span>
          </button>

          {/* Forward / Back Navigation */}
          <div className="flex items-center gap-2">
            {stage > 1 && (
              <button
                onClick={() => setStage((prev) => (prev - 1) as StageNumber)}
                className="px-3.5 py-2 rounded-lg text-xs font-black font-space-grotesk bg-[var(--surface)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] text-[var(--ink)] hover:bg-[var(--muted-light)] transition-colors cursor-pointer"
              >
                BACK
              </button>
            )}

            {stage < 4 ? (
              <button
                onClick={() => handleNextStage((stage + 1) as StageNumber)}
                className="px-5 py-2 rounded-lg text-xs font-black font-space-grotesk bg-[var(--lime)] text-[var(--ink)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_rgba(35,61,51,0.14)] active:translate-x-0.5 active:translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>
                  {stage === 1 && '👁️ SHOW ME (VISUAL)'}
                  {stage === 2 && '🎮 TRY IT (SANDBOX)'}
                  {stage === 3 && '🧠 TEST ME (QUIZ)'}
                </span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            ) : (
              onNextConcept && (
                <button
                  onClick={() => {
                    setStage(1);
                    setSelectedQuizOption(null);
                    setIsQuizSubmitted(false);
                    onNextConcept();
                  }}
                  className="px-5 py-2 rounded-lg text-xs font-black font-space-grotesk bg-[var(--yellow)] text-[var(--ink)] border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:-translate-y-0.5 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>NEXT CONCEPT</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              )
            )}
          </div>
        </div>

        {/* Still Confused Analogy Drawer */}
        {showAnalogy && (
          <div className="bg-[var(--tone-f4efe5)] border-t-3 border-[var(--border)] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[var(--ink)] font-mono">
                  EVERYDAY INDIAN ANALOGY
                </span>
                <p className="text-xs text-[var(--ink)] leading-relaxed font-bold">
                  {concept.stillConfused}
                </p>
              </div>
              <button
                onClick={() => setShowAnalogy(false)}
                className="px-3 py-1 rounded-lg bg-[var(--yellow)] border-2 border-[var(--border)] text-[var(--ink)] text-xs font-black font-space-grotesk shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:bg-[var(--surface)] transition-colors shrink-0 cursor-pointer"
              >
                GOT IT!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
