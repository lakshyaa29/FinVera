'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppShell } from '../../../components/layout/AppShell';
import { ArrowLeft, Calculator, Check, X, RefreshCw, DollarSign, PiggyBank, Ban } from 'lucide-react';
import { useUserState } from '../../../context/UserStateContext';
import { BUDGET_SCENARIOS, BudgetScenario, ExpenseItem } from './gameData';

type Allocation = 'SPEND' | 'SAVE' | 'SKIP' | 'UNALLOCATED';

export default function BudgetBasketPage() {
  const { addMicroXp } = useUserState();
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [allocations, setAllocations] = useState<Record<string, Allocation>>({});
  const [gameOver, setGameOver] = useState(false);

  const scenario = BUDGET_SCENARIOS[scenarioIndex];

  useEffect(() => {
    // Reset allocations when scenario changes
    const initialAllocations: Record<string, Allocation> = {};
    scenario.expenses.forEach(ex => {
      initialAllocations[ex.id] = 'UNALLOCATED';
    });
    setAllocations(initialAllocations);
    setGameOver(false);
  }, [scenario]);

  const handleAllocate = (expenseId: string, type: Allocation) => {
    setAllocations(prev => ({
      ...prev,
      [expenseId]: type
    }));
  };

  // Calculate totals
  const totalSpent = scenario.expenses
    .filter(ex => allocations[ex.id] === 'SPEND')
    .reduce((sum, ex) => sum + ex.amount, 0);

  const totalSaved = scenario.expenses
    .filter(ex => allocations[ex.id] === 'SAVE')
    .reduce((sum, ex) => sum + ex.amount, 0);

  const totalUsed = totalSpent + totalSaved;
  const remainingBudget = scenario.totalBudget - totalUsed;
  const isOverBudget = remainingBudget < 0;

  const unallocatedCount = Object.values(allocations).filter(v => v === 'UNALLOCATED').length;
  const isReadyToSubmit = unallocatedCount === 0;

  const handleSubmit = () => {
    if (isOverBudget) {
      alert("You are over budget! Please adjust your allocations before submitting.");
      return;
    }

    setGameOver(true);
    addMicroXp(40, 'game_complete');
  };

  const generateFeedback = () => {
    const feedbackList: string[] = [];
    let essentialSkipped = 0;

    scenario.expenses.forEach(ex => {
      const state = allocations[ex.id];
      if (ex.isEssential && state === 'SKIP') {
        essentialSkipped++;
        if (ex.feedbackIfSkipped) feedbackList.push(`⚠️ ${ex.feedbackIfSkipped}`);
        else feedbackList.push(`⚠️ You skipped ${ex.name}, which was an essential expense.`);
      }

      if (!ex.isEssential && state === 'SPEND' && ex.feedbackIfSpent) {
        feedbackList.push(`💡 ${ex.feedbackIfSpent}`);
      }

      if (!ex.isEssential && state === 'SAVE' && ex.category === 'Goal') {
        if (ex.feedbackIfSpent) feedbackList.push(`🎉 ${ex.feedbackIfSpent}`);
      }
    });

    if (essentialSkipped === 0) {
      feedbackList.unshift("✅ Great job! You covered all essential expenses.");
    }

    if (totalSaved > 0) {
      feedbackList.push(`💰 You successfully saved ₹${totalSaved.toLocaleString('en-IN')}!`);
    }

    return feedbackList;
  };

  const nextScenario = () => {
    if (scenarioIndex < BUDGET_SCENARIOS.length - 1) {
      setScenarioIndex(i => i + 1);
    } else {
      setScenarioIndex(0); // loop back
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
              Budget Basket
            </h1>
          </div>
        </div>

        {!gameOver ? (
          <div className="flex flex-col lg:flex-row gap-6 px-4">
            {/* Left Column: Scenario & Budget */}
            <div className="lg:w-1/3 space-y-6">
              <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-4xl">{scenario.avatar}</div>
                  <div>
                    <h2 className="font-display font-black text-xl text-[var(--ink)]">{scenario.characterName}</h2>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[var(--muted-light)] border border-[var(--border)] rounded">
                      {scenario.characterRole}
                    </span>
                  </div>
                </div>
                <p className="text-sm font-medium text-[var(--muted)]">{scenario.story}</p>
              </div>

              <div className="bg-[var(--ink)] text-[var(--surface)] rounded-xl p-5 border-3 border-[var(--border)] shadow-[4px_4px_0px_var(--yellow)]">
                <h3 className="text-xs font-mono font-bold text-[var(--tone-b7b7ac)] mb-1">AVAILABLE BUDGET</h3>
                <div className="font-display font-black text-4xl mb-4 text-[var(--warning)]">
                  ₹{scenario.totalBudget.toLocaleString('en-IN')}
                </div>

                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between items-center border-b border-[var(--tone-333)] pb-2">
                    <span className="text-[var(--tone-c0d5e0)] flex items-center gap-2"><DollarSign className="w-4 h-4" /> Spent</span>
                    <span>- ₹{totalSpent.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[var(--tone-333)] pb-2">
                    <span className="text-[var(--positive)] flex items-center gap-2"><PiggyBank className="w-4 h-4" /> Saved</span>
                    <span>- ₹{totalSaved.toLocaleString('en-IN')}</span>
                  </div>
                  <div className={`flex justify-between items-center pt-2 font-bold ${isOverBudget ? 'text-[var(--tone-dec9cf)]' : 'text-[var(--surface)]'}`}>
                    <span>Remaining</span>
                    <span>₹{remainingBudget.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6 h-3 w-full bg-[var(--tone-333)] rounded-full overflow-hidden flex">
                  <div style={{ width: `${Math.min(100, (totalSpent / scenario.totalBudget) * 100)}%` }} className="bg-[var(--tone-c0d5e0)] h-full transition-all"></div>
                  <div style={{ width: `${Math.min(100, (totalSaved / scenario.totalBudget) * 100)}%` }} className="bg-[var(--lime)] h-full transition-all"></div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!isReadyToSubmit || isOverBudget}
                className={`w-full py-4 rounded-xl font-display font-black text-lg border-3 border-[var(--border)] transition-all
                  ${!isReadyToSubmit
                    ? 'bg-[var(--muted-light)] text-[var(--tone-a0a096)] cursor-not-allowed shadow-none'
                    : isOverBudget
                      ? 'bg-[var(--tone-dec9cf)] text-[var(--ink)] cursor-not-allowed'
                      : 'bg-[var(--yellow)] text-[var(--ink)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_rgba(35,61,51,0.14)]'
                  }
                `}
              >
                {isOverBudget ? 'Over Budget!' : !isReadyToSubmit ? 'Allocate All Items' : 'Submit Budget'}
              </button>
            </div>

            {/* Right Column: Cards */}
            <div className="lg:w-2/3">
              <div className="bg-[var(--surface-raised)] border-3 border-[var(--border)] rounded-xl p-5 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
                <h3 className="font-display font-black text-xl mb-4 border-b-2 border-[var(--border)] pb-2">Expenses & Goals</h3>

                <div className="space-y-4">
                  {scenario.expenses.map((expense) => {
                    const state = allocations[expense.id];
                    return (
                      <div key={expense.id} className={`p-4 border-2 rounded-lg transition-all ${
                        state === 'UNALLOCATED' ? 'bg-[var(--surface)] border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]' :
                        state === 'SPEND' ? 'bg-[var(--tone-f1fafe)] border-[var(--tone-abc8d1)]' :
                        state === 'SAVE' ? 'bg-[var(--mint-light)] border-[var(--lime)]' :
                        'bg-[var(--surface-raised)] border-[var(--tone-cdd9d1)] opacity-70'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-display font-black text-lg text-[var(--ink)]">{expense.name}</h4>
                              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-[var(--muted-light)] text-[var(--muted)] border border-[var(--tone-cdd9d1)] rounded">
                                {expense.category}
                              </span>
                            </div>
                            <p className="text-xs font-medium text-[var(--muted)]">{expense.description}</p>
                          </div>
                          <div className="font-mono font-black text-xl text-[var(--ink)]">
                            ₹{expense.amount.toLocaleString('en-IN')}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2 w-full pt-3 border-t border-[var(--tone-cdd9d1)]">
                          <button
                            onClick={() => handleAllocate(expense.id, 'SPEND')}
                            className={`flex-1 py-1.5 text-xs font-bold rounded border-2 transition-all flex justify-center items-center gap-1 ${
                              state === 'SPEND' ? 'bg-[var(--tone-abc8d1)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--tone-cdd9d1)] hover:bg-[var(--tone-f1fafe)] hover:border-[var(--tone-abc8d1)]'
                            }`}
                          >
                            <DollarSign className="w-3.5 h-3.5" /> Spend
                          </button>

                          <button
                            onClick={() => handleAllocate(expense.id, 'SAVE')}
                            className={`flex-1 py-1.5 text-xs font-bold rounded border-2 transition-all flex justify-center items-center gap-1 ${
                              state === 'SAVE' ? 'bg-[var(--lime)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--tone-cdd9d1)] hover:bg-[var(--mint-light)] hover:border-[var(--lime)]'
                            }`}
                          >
                            <PiggyBank className="w-3.5 h-3.5" /> Save
                          </button>

                          <button
                            onClick={() => handleAllocate(expense.id, 'SKIP')}
                            className={`flex-1 py-1.5 text-xs font-bold rounded border-2 transition-all flex justify-center items-center gap-1 ${
                              state === 'SKIP' ? 'bg-[var(--muted-light)] text-[var(--ink)] border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]' : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--tone-cdd9d1)] hover:bg-[var(--muted-light)] hover:text-[var(--ink)]'
                            }`}
                          >
                            <Ban className="w-3.5 h-3.5" /> Skip
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Feedback View */
          <div className="max-w-2xl mx-auto px-4">
            <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl shadow-[6px_6px_0px_rgba(35,61,51,0.14)] p-6 sm:p-8">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-[var(--border)]">
                <div className="w-16 h-16 bg-[var(--yellow)] rounded-full border-3 border-[var(--border)] flex items-center justify-center shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
                  <Calculator className="w-8 h-8 text-[var(--ink)] stroke-[2.5]" />
                </div>
                <div>
                  <h2 className="font-display font-black text-2xl text-[var(--ink)]">Month Completed!</h2>
                  <p className="text-sm font-medium text-[var(--muted)]">Here is a review of your budgeting decisions.</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 text-center font-mono">
                <div className="bg-[var(--surface-raised)] border-2 border-[var(--border)] rounded-lg p-3">
                  <p className="text-[10px] font-bold text-[var(--muted)] mb-1">BUDGET</p>
                  <p className="font-black text-[var(--ink)]">₹{scenario.totalBudget.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-[var(--tone-f1fafe)] border-2 border-[var(--tone-abc8d1)] rounded-lg p-3">
                  <p className="text-[10px] font-bold text-[var(--tone-abc8d1)] mb-1">SPENT</p>
                  <p className="font-black text-[var(--ink)]">₹{totalSpent.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-[var(--mint-light)] border-2 border-[var(--lime)] rounded-lg p-3">
                  <p className="text-[10px] font-bold text-[var(--positive)] mb-1">SAVED</p>
                  <p className="font-black text-[var(--ink)]">₹{totalSaved.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <h3 className="font-display font-black text-lg text-[var(--ink)]">Feedback</h3>
                {generateFeedback().map((msg, i) => (
                  <div key={i} className="p-3 bg-[var(--surface-raised)] border-l-4 border-[var(--border)] rounded-r-lg font-medium text-sm text-[var(--ink)]">
                    {msg}
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setGameOver(false)}
                  className="flex-1 nb-btn nb-btn-white py-3"
                >
                  Revise Budget
                </button>
                <button
                  onClick={nextScenario}
                  className="flex-1 nb-btn nb-btn-yellow py-3"
                >
                  Next Scenario
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
