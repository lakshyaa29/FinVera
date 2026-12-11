'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppShell } from '../../../components/layout/AppShell';
import { ArrowLeft, ShieldAlert, Check, X, Search, AlertTriangle, FileText } from 'lucide-react';
import { useUserState } from '../../../context/UserStateContext';
import { DETECTIVE_CASES, InvestigationCase, Clue } from './gameData';

export default function InvestmentDetectivePage() {
  const { addMicroXp } = useUserState();
  const [caseIndex, setCaseIndex] = useState(0);
  const [foundClues, setFoundClues] = useState<string[]>([]); // Array of chunk IDs
  const [showDecision, setShowDecision] = useState(false);
  const [decisionMade, setDecisionMade] = useState(false);
  const [decisionResult, setDecisionResult] = useState<{isOptimal: boolean, explanation: string} | null>(null);

  const currentCase = DETECTIVE_CASES[caseIndex];

  const totalSuspiciousChunks = currentCase.messageChunks.filter(c => c.isSuspicious).length;
  const foundSuspiciousCount = currentCase.messageChunks.filter(c => c.isSuspicious && foundClues.includes(c.id)).length;

  // Can proceed to decision if they found at least half the clues, or if they just want to guess
  const canMakeDecision = foundSuspiciousCount > 0;

  useEffect(() => {
    // Reset state on case change
    setFoundClues([]);
    setShowDecision(false);
    setDecisionMade(false);
    setDecisionResult(null);
  }, [caseIndex]);

  const handleChunkClick = (chunk: Clue) => {
    if (showDecision || decisionMade) return;

    if (!foundClues.includes(chunk.id)) {
      setFoundClues(prev => [...prev, chunk.id]);

      if (chunk.isSuspicious) {
        addMicroXp(10, 'correct_answer'); // Found a clue
      }
    }
  };

  const handleDecision = (isOptimal: boolean, explanation: string) => {
    setDecisionMade(true);
    setDecisionResult({ isOptimal, explanation });

    if (isOptimal) {
      addMicroXp(50, 'game_complete');
    } else {
      addMicroXp(10, 'wrong_answer');
    }
  };

  const nextCase = () => {
    if (caseIndex < DETECTIVE_CASES.length - 1) {
      setCaseIndex(i => i + 1);
    } else {
      setCaseIndex(0); // loop
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto pb-12">
        <div className="flex items-center gap-4 pb-6 px-4 border-b-2 border-[var(--border)] mb-6">
          <Link href="/games" className="p-2 bg-[var(--surface)] border-2 border-[var(--border)] rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all">
            <ArrowLeft className="w-5 h-5 text-[var(--ink)]" />
          </Link>
          <div className="flex-1">
            <h1 className="font-display font-black text-2xl sm:text-3xl text-[var(--ink)]">
              Investment Detective
            </h1>
          </div>
          <div className="bg-[var(--surface)] border-2 border-[var(--border)] rounded-lg px-3 py-1 font-mono font-bold text-sm">
            Case {caseIndex + 1} / {DETECTIVE_CASES.length}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 px-4">

          {/* Main Investigation Area */}
          <div className="lg:w-2/3 space-y-6">
            <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
              <div className="flex items-center gap-3 mb-2">
                <ShieldAlert className="w-6 h-6 text-[var(--negative)] stroke-[2.5]" />
                <h2 className="font-display font-black text-xl text-[var(--ink)]">
                  {currentCase.title}
                </h2>
              </div>
              <p className="text-sm font-medium text-[var(--muted)] mb-4">
                {currentCase.description}
              </p>

              <div className="bg-[var(--surface-raised)] border-2 border-[var(--tone-cdd9d1)] rounded-lg overflow-hidden">
                <div className="bg-[var(--muted-light)] px-4 py-2 border-b-2 border-[var(--tone-cdd9d1)] flex justify-between items-center">
                  <span className="text-xs font-bold text-[var(--muted)]">{currentCase.platform}</span>
                  <span className="text-xs font-mono font-bold text-[var(--ink)]">{currentCase.sender}</span>
                </div>

                <div className="p-6 text-base sm:text-lg font-medium leading-relaxed">
                  {currentCase.messageChunks.map(chunk => {
                    const isSelected = foundClues.includes(chunk.id);
                    let chunkClass = "inline transition-colors cursor-pointer rounded px-1 mx-[1px] ";

                    if (isSelected) {
                      if (chunk.isSuspicious) {
                        chunkClass += "bg-[var(--tone-dec9cf)] text-[var(--ink)] border-b-2 border-[var(--border)]";
                      } else {
                        chunkClass += "bg-[var(--muted-light)] text-[var(--muted)]";
                      }
                    } else {
                      chunkClass += "hover:bg-[var(--yellow)] hover:text-[var(--ink)]";
                    }

                    return (
                      <span
                        key={chunk.id}
                        onClick={() => handleChunkClick(chunk)}
                        className={chunkClass}
                      >
                        {chunk.text}
                      </span>
                    );
                  })}
                </div>
              </div>

              <p className="text-xs text-[var(--muted)] mt-4 font-bold flex items-center gap-1">
                <Search className="w-3.5 h-3.5" /> Tap on suspicious phrases to investigate them.
              </p>
            </div>

            {/* Decision Section */}
            {showDecision && !decisionMade && (
              <div className="bg-[var(--muted-light)] border-3 border-[var(--border)] rounded-xl p-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)] animate-fade-in">
                <h3 className="font-display font-black text-xl text-[var(--ink)] mb-4">
                  {currentCase.decision.question}
                </h3>
                <div className="space-y-3">
                  {currentCase.decision.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleDecision(opt.isOptimal, opt.explanation)}
                      className="w-full text-left p-4 rounded-lg border-2 border-[var(--border)] bg-[var(--surface)] font-medium text-sm transition-all hover:bg-[var(--surface-raised)] hover:translate-x-0.5 hover:translate-y-0.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {decisionMade && decisionResult && (
              <div className={`border-3 border-[var(--border)] rounded-xl p-6 shadow-[4px_4px_0px_rgba(35,61,51,0.14)] animate-fade-in ${
                decisionResult.isOptimal ? 'bg-[var(--lime)]' : 'bg-[var(--tone-dec9cf)]'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  {decisionResult.isOptimal ? (
                    <Check className="w-8 h-8 stroke-[3] text-[var(--ink)]" />
                  ) : (
                    <AlertTriangle className="w-8 h-8 stroke-[3] text-[var(--ink)]" />
                  )}
                  <h3 className="font-display font-black text-2xl text-[var(--ink)]">
                    {decisionResult.isOptimal ? 'Good Call!' : 'Careful!'}
                  </h3>
                </div>

                <p className="font-medium text-[var(--ink)] bg-[var(--surface)]/50 p-4 rounded-lg border-2 border-[var(--border)] mb-6">
                  {decisionResult.explanation}
                </p>

                <button
                  onClick={nextCase}
                  className="w-full nb-btn nb-btn-black py-3"
                >
                  {caseIndex < DETECTIVE_CASES.length - 1 ? 'Next Case' : 'Finish Investigation'}
                </button>
              </div>
            )}
          </div>

          {/* Evidence Board (Sidebar) */}
          <div className="lg:w-1/3">
            <div className="bg-[var(--ink)] text-[var(--surface)] border-3 border-[var(--border)] rounded-xl shadow-[4px_4px_0px_var(--lime)] flex flex-col h-full min-h-[400px]">
              <div className="p-4 border-b border-[var(--tone-333)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[var(--positive)]" />
                  <h3 className="font-display font-black text-lg text-[var(--surface)]">Evidence Board</h3>
                </div>
                <div className="text-xs font-mono font-bold bg-[var(--tone-333)] px-2 py-1 rounded">
                  {foundSuspiciousCount} / {totalSuspiciousChunks} Clues
                </div>
              </div>

              <div className="p-4 flex-1 overflow-y-auto space-y-4">
                {foundClues.length === 0 ? (
                  <div className="text-center text-[var(--muted)] text-sm mt-8 font-medium">
                    No evidence collected yet.<br/>Tap suspicious text in the message.
                  </div>
                ) : (
                  currentCase.messageChunks
                    .filter(c => foundClues.includes(c.id))
                    .map(chunk => (
                      <div
                        key={chunk.id}
                        className={`p-3 rounded-lg border-2 text-sm animate-fade-in ${
                          chunk.isSuspicious
                            ? 'bg-[var(--tone-dec9cf)] border-[var(--coral)] text-[var(--ink)]'
                            : 'bg-[var(--tone-333)] border-[var(--tone-555)] text-[var(--tone-a0a096)]'
                        }`}
                      >
                        <p className="font-bold italic mb-2">"{chunk.text.trim()}"</p>
                        {chunk.isSuspicious ? (
                          <div className="bg-[var(--surface)]/30 p-2 rounded text-xs font-medium border border-[var(--border)]/20">
                            <span className="font-black block mb-1 uppercase tracking-wider">{chunk.type}</span>
                            {chunk.explanation}
                          </div>
                        ) : (
                          <p className="text-xs">This seems like normal communication.</p>
                        )}
                      </div>
                    ))
                )}
              </div>

              <div className="p-4 border-t border-[var(--tone-333)]">
                <button
                  onClick={() => setShowDecision(true)}
                  disabled={!canMakeDecision || showDecision || decisionMade}
                  className={`w-full py-3 rounded-lg font-display font-bold text-sm transition-all border-2
                    ${(!canMakeDecision || showDecision || decisionMade)
                      ? 'bg-[var(--tone-333)] text-[var(--muted)] border-[var(--tone-555)] cursor-not-allowed'
                      : 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] hover:bg-[var(--tone-8aff1a)]'
                    }
                  `}
                >
                  Make a Decision
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </AppShell>
  );
}
