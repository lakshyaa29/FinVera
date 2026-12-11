'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { AppShell } from '../../../components/layout/AppShell';
import { useUserState } from '../../../context/UserStateContext';
import { ALL_LESSONS } from '../../../data/lessonsData';
import { evaluateLevelUnlock } from '../../../data/unlockRequirements';
import { ExplainSimplyToggle } from '../../../components/lessons/ExplainSimplyToggle';
import { InteractiveNeedsVsWants } from '../../../components/lessons/InteractiveNeedsVsWants';
import { InteractiveBudgetWidget } from '../../../components/lessons/InteractiveBudgetWidget';
import { CompoundInterestCalc } from '../../../components/calculators/CompoundInterestCalc';
import { SipCalculator } from '../../../components/calculators/SipCalculator';
import { InflationCalculator } from '../../../components/calculators/InflationCalculator';
import { EmiCalculator } from '../../../components/calculators/EmiCalculator';
import { SavingsGoalCalc } from '../../../components/calculators/SavingsGoalCalc';
import { QuizComponent } from '../../../components/lessons/QuizComponent';
import { CompletionModal } from '../../../components/lessons/CompletionModal';
import { DecisionCard } from '../../../components/gamification/DecisionCard';
import { ScenarioSimulation } from '../../../components/gamification/ScenarioSimulation';
import { QuickFire } from '../../../components/gamification/QuickFire';
import { BossChallenge } from '../../../components/gamification/BossChallenge';
import { ComboIndicator } from '../../../components/gamification/ComboIndicator';
import { AITutorButton } from '../../../components/ai/AITutorButton';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Zap,
  Lock,
  Clock,
  Target,
  Check,
} from 'lucide-react';

export default function LessonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params?.lessonId as string;
  const { progress, completeLesson, recordQuizPass, recordAssessment } = useUserState();

  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false);
  const [newAchievements, setNewAchievements] = useState<string[]>([]);
  const [selectedScenarioChoice, setSelectedScenarioChoice] = useState<number | null>(null);
  const [currentInteractionIdx, setCurrentInteractionIdx] = useState(0);
  const [practiceDone, setPracticeDone] = useState(false);

  const lesson = ALL_LESSONS.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <AppShell>
        <div className="text-center py-20 space-y-4">
          <h2 className="font-display font-black text-2xl text-[var(--ink)]">Lesson Not Found</h2>
          <p className="text-sm text-[var(--muted)]">The lesson you are looking for does not exist.</p>
          <Link
            href="/learn"
            className="nb-btn nb-btn-secondary text-sm"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Return to Roadmap</span>
          </Link>
        </div>
      </AppShell>
    );
  }

  // Check if level is locked
  const unlockState = evaluateLevelUnlock(lesson.level, progress.completedLessonIds, ALL_LESSONS);

  if (!unlockState.isUnlocked) {
    return (
      <AppShell>
        <div className="max-w-md mx-auto my-16 p-8 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] text-center shadow-[6px_6px_0px_rgba(35,61,51,0.14)]">
          <div className="w-14 h-14 mx-auto rounded-lg bg-[var(--yellow)] border-2 border-[var(--border)] flex items-center justify-center mb-4 shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
            <Lock className="w-6 h-6 text-[var(--ink)]" />
          </div>
          <span className="nb-tag bg-[var(--coral)] text-[var(--ink)]">
            SECTION LOCKED
          </span>
          <h2 className="font-display font-black text-2xl text-[var(--ink)] mt-3 mb-2 tracking-tight">
            {lesson.levelName.toUpperCase()} IS LOCKED
          </h2>
          <p className="text-xs sm:text-sm text-[var(--muted)] mb-6 leading-relaxed font-medium">
            {unlockState.statusText}. Complete prerequisite foundational modules to earn access.
          </p>
          <Link
            href="/learn"
            className="nb-btn nb-btn-primary text-sm w-full py-3"
          >
            <span>Go to Active Roadmap</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </Link>
        </div>
      </AppShell>
    );
  }

  const currentIndex = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = ALL_LESSONS[currentIndex + 1];

  const handleQuizComplete = async (allPassed: boolean, answers: number[]) => {
    await recordAssessment(lesson.id, answers);
    if (allPassed) {
      recordQuizPass();
    }
    const res = completeLesson(lesson.id, lesson.xpReward);
    setNewAchievements(res.newAchievements);
    setIsCompletedModalOpen(true);
  };

  const isAlreadyCompleted = progress.completedLessonIds.includes(lesson.id);

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-8 pb-14">
        {/* Navigation Breadcrumb Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[var(--border)]">
          <Link
            href="/learn"
            className="nb-btn nb-btn-secondary text-xs py-1.5 px-3"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Roadmap</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[var(--surface)] border-2 border-[var(--border)] text-[var(--ink)]">
              L0{lesson.level}: {lesson.levelName}
            </span>
            <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[var(--lime)] border-2 border-[var(--border)] text-[var(--ink)]">
              +{lesson.xpReward} XP
            </span>
          </div>
        </div>

        {/* Lesson Header Banner */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--muted)]">
            <Clock className="w-3.5 h-3.5" />
            <span>{lesson.estimatedMinutes} MIN READ</span>
            <span>•</span>
            <span className="text-[var(--ink)]">{lesson.concept.toUpperCase()}</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-[var(--ink)] tracking-tight leading-[1.05]">
            {lesson.title.toUpperCase()}
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink)] font-medium leading-relaxed">
            {lesson.shortDescription}
          </p>

          {isAlreadyCompleted && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--lime)] border-2 border-[var(--border)] text-xs font-display font-black text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
              <span>✓ YOU HAVE COMPLETED THIS MODULE (REVIEW MODE)</span>
            </div>
          )}
        </div>

        {/* NEW GAMIFIED FLOW */}
        {lesson.microInteractions && lesson.microInteractions.length > 0 ? (
          <div className="space-y-6">
            <ComboIndicator />
            {lesson.microInteractions.slice(0, currentInteractionIdx + 1).map((interaction, idx) => {
              const isLatest = idx === currentInteractionIdx;
              const handleNext = () => {
                if (isLatest) {
                  if (idx === lesson.microInteractions!.length - 1) {
                    setPracticeDone(true);
                  } else {
                    setCurrentInteractionIdx(prev => prev + 1);
                  }
                }
              };

              return (
                <div key={interaction.id} className={`transition-all duration-500 ${!isLatest ? 'opacity-70' : 'animate-in slide-in-from-bottom-4'}`}>
                  {interaction.type === 'text' && (
                    <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-4">
                      <h3 className="font-display font-black text-xl uppercase">{interaction.title}</h3>
                      <p className="text-sm font-medium whitespace-pre-line">{interaction.content}</p>
                      {isLatest && (
                        <button onClick={handleNext} className="mt-4 nb-btn nb-btn-primary text-sm w-full py-2">
                          <span>Continue</span>
                          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      )}
                    </div>
                  )}

                  {interaction.type === 'decision-card' && (
                    <DecisionCard
                      title={interaction.title || 'Decision'}
                      scenario={interaction.content || ''}
                      choices={interaction.data.choices}
                      onComplete={handleNext}
                    />
                  )}

                  {interaction.type === 'scenario-simulation' && (
                    <ScenarioSimulation
                      title={interaction.title || 'Simulation'}
                      initialState={interaction.data.initialState}
                      event={interaction.data.event}
                      choices={interaction.data.choices}
                      onComplete={handleNext}
                    />
                  )}

                  {interaction.type === 'quick-fire' && (
                    <QuickFire
                      title={interaction.title || 'Quick Check'}
                      questions={interaction.data.questions}
                      onComplete={handleNext}
                    />
                  )}

                  {interaction.type === 'boss-challenge' && (
                    <BossChallenge
                      title={interaction.title || 'Boss Challenge'}
                      scenario={interaction.content || ''}
                      initialCapital={interaction.data.initialCapital}
                      allocations={interaction.data.allocations}
                      rules={interaction.data.rules}
                      onComplete={handleNext}
                    />
                  )}

                  {isLatest && (
                    <div className="mt-4 flex justify-end">
                      <AITutorButton lessonId={lesson.id} topic={interaction.title} variant="inline" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* OLD STATIC FLOW FALLBACK */
          <>
            {/* 1. LEARN STEP: Written Concepts */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="nb-tag bg-[var(--lime)] text-[var(--ink)]">
                  STEP 1
                </span>
                <span className="font-display font-black text-xs uppercase tracking-wider text-[var(--ink)]">
                  CORE PRINCIPLES
                </span>
              </div>

              <div className="space-y-4">
                {lesson.contentSections.map((section, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-3"
                  >
                    <h3 className="font-display font-black text-lg sm:text-xl text-[var(--ink)] tracking-tight">
                      {section.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink)] font-medium leading-relaxed whitespace-pre-line">
                      {section.body}
                    </p>

                    {section.keyTakeaways && section.keyTakeaways.length > 0 && (
                      <div className="mt-4 pt-3.5 border-t-2 border-[var(--border)] space-y-2 bg-[var(--surface-raised)] p-3 rounded-lg border">
                        <span className="font-display font-black text-xs uppercase tracking-wider text-[var(--ink)]">
                          KEY TAKEAWAYS:
                        </span>
                        <ul className="space-y-1.5 text-xs text-[var(--ink)] font-medium">
                          {section.keyTakeaways.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2">
                              <span className="font-bold text-[var(--positive)] text-sm leading-none mt-0.5">●</span>
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 2. UNDERSTAND STEP: Explain Simply Mode */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="nb-tag bg-[var(--blue)] text-[var(--ink)]">
                  STEP 2
                </span>
                <span className="font-display font-black text-xs uppercase tracking-wider text-[var(--ink)]">
                  CONCEPT TRANSLATION
                </span>
              </div>
              <ExplainSimplyToggle data={lesson.explainSimply} />
            </div>

            {/* 3. TRY IT STEP: CONTEXTUAL IN-LESSON CALCULATOR / WIDGET */}
            {lesson.interactiveType !== 'quiz-only' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="nb-tag bg-[var(--yellow)] text-[var(--ink)]">
                      STEP 3
                    </span>
                    <span className="font-display font-black text-xs uppercase tracking-wider text-[var(--ink)]">
                      TRY IT YOURSELF & TEST THE MATH
                    </span>
                  </div>
                </div>

                {lesson.interactivePrompt && (
                  <p className="text-xs font-mono font-bold text-[var(--muted)] mb-2">
                    💡 {lesson.interactivePrompt}
                  </p>
                )}

                {/* Render Contextual Component */}
                {lesson.interactiveType === 'compound-interest' && (
                  <CompoundInterestCalc
                    initialValues={lesson.interactiveInitialValues}
                    compact={false}
                  />
                )}
                {lesson.interactiveType === 'sip' && (
                  <SipCalculator initialValues={lesson.interactiveInitialValues} compact={false} />
                )}
                {lesson.interactiveType === 'inflation' && (
                  <InflationCalculator initialValues={lesson.interactiveInitialValues} />
                )}
                {lesson.interactiveType === 'emi' && (
                  <EmiCalculator initialValues={lesson.interactiveInitialValues} />
                )}
                {lesson.interactiveType === 'savings-goal' && (
                  <SavingsGoalCalc initialValues={lesson.interactiveInitialValues} />
                )}
                {lesson.interactiveType === 'needs-vs-wants' && <InteractiveNeedsVsWants />}
                {lesson.interactiveType === 'interactive-budget' && <InteractiveBudgetWidget />}
              </div>
            )}

            {/* 4. REAL-LIFE SCENARIO STEP */}
            {lesson.realLifeScenario && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="nb-tag bg-[var(--lavender)] text-[var(--ink)]">
                    STEP 4
                  </span>
                  <span className="font-display font-black text-xs uppercase tracking-wider text-[var(--ink)]">
                    REAL-WORLD DECISION CHALLENGE
                  </span>
                </div>

                <div className="p-6 rounded-xl bg-[var(--surface)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
                  <h3 className="font-display font-black text-lg text-[var(--ink)] mb-2">
                    {lesson.realLifeScenario.title.toUpperCase()}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink)] font-medium leading-relaxed mb-5">
                    {lesson.realLifeScenario.scenario}
                  </p>

                  <div className="space-y-3">
                    {lesson.realLifeScenario.choices.map((choice, cIdx) => {
                      const isSelected = selectedScenarioChoice === cIdx;
                      return (
                        <div key={cIdx} className="space-y-2">
                          <button
                            onClick={() => setSelectedScenarioChoice(cIdx)}
                            className={`w-full text-left p-4 rounded-lg border-2 border-[var(--border)] transition-all text-xs sm:text-sm font-display font-bold flex items-center justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? choice.isOptimal
                                  ? 'bg-[var(--lime)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5'
                                  : 'bg-[var(--coral)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] translate-x-0.5 translate-y-0.5'
                                : 'bg-[var(--surface-raised)] hover:bg-[var(--surface)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                            }`}
                          >
                            <span>{choice.text}</span>
                            {isSelected && (
                              <span className="font-mono text-xs font-black">
                                {choice.isOptimal ? '✓ OPTIMAL' : '✕ SUB-OPTIMAL'}
                              </span>
                            )}
                          </button>

                          {isSelected && (
                            <div
                              className={`p-3.5 rounded-lg border-2 border-[var(--border)] text-xs leading-relaxed ${
                                choice.isOptimal
                                  ? 'bg-[var(--mint-light)] text-[var(--ink)]'
                                  : 'bg-[var(--coral-light)] text-[var(--ink)]'
                              }`}
                            >
                              <span className="font-bold">Financial Analysis: </span>
                              {choice.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

          </>
        )}

        {(!lesson.microInteractions?.length || practiceDone) && <section aria-label="Knowledge check" className="space-y-3">
          <h2 className="font-display font-bold text-xl">Check your understanding</h2>
          <p className="text-sm text-[var(--muted)]">Your answers help choose what to practise next. You can revisit this lesson and try again.</p>
          <QuizComponent key={lesson.id} questions={lesson.quiz} onComplete={handleQuizComplete} />
        </section>}

        <AITutorButton lessonId={lesson.id} topic={lesson.title} variant="floating" />

        {/* Completion Celebration Modal */}
        <CompletionModal
          isOpen={isCompletedModalOpen}
          lessonTitle={lesson.title}
          xpEarned={lesson.xpReward}
          streakDays={progress.streakDays}
          nextLessonId={nextLesson ? nextLesson.id : undefined}
          newAchievements={newAchievements}
          onClose={() => setIsCompletedModalOpen(false)}
        />
      </div>
    </AppShell>
  );
}
