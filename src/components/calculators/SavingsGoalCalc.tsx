'use client';

import React, { useState, useMemo } from 'react';
import { calculateSavingsGoal } from '../../lib/calculations';
import { formatINR } from '../../lib/formatters';
import { CheckCircle2, AlertCircle, HelpCircle, Info, Target, Sparkles } from 'lucide-react';

interface SavingsGoalCalcProps {
  initialValues?: {
    targetAmount?: number;
    currentSavings?: number;
    monthlyContribution?: number;
    expectedReturn?: number;
    targetDuration?: number;
  };
}

export function SavingsGoalCalc({ initialValues }: SavingsGoalCalcProps) {
  const [targetAmount, setTargetAmount] = useState<number>(
    initialValues?.targetAmount ?? 500000
  );
  const [currentSavings, setCurrentSavings] = useState<number>(
    initialValues?.currentSavings ?? 50000
  );
  const [monthlyContribution, setMonthlyContribution] = useState<number>(
    initialValues?.monthlyContribution ?? 10000
  );
  const [expectedReturn, setExpectedReturn] = useState<number>(
    initialValues?.expectedReturn ?? 10
  );
  const [targetDuration, setTargetDuration] = useState<number>(
    initialValues?.targetDuration ?? 3
  );

  const result = useMemo(() => {
    return calculateSavingsGoal(
      targetAmount,
      currentSavings,
      monthlyContribution,
      expectedReturn,
      targetDuration
    );
  }, [targetAmount, currentSavings, monthlyContribution, expectedReturn, targetDuration]);

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[var(--lime)] border-2 border-[var(--border)] rounded-full inline-block" />
            <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] tracking-tight">
              Savings Goal & Target Planner
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-1">
            Reverse-engineer your milestones and calculate your required monthly investment.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded bg-[var(--lime)] text-[var(--ink)] border-2 border-[var(--border)] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 self-start sm:self-auto">
          Target-Date Math
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Target Amount */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Target Goal Amount</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="5000"
                  max="100000000"
                  step="25000"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Math.max(5000, Number(e.target.value)))}
                  className="w-32 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="50000"
              max="5000000"
              step="25000"
              value={targetAmount}
              onChange={(e) => setTargetAmount(Number(e.target.value))}
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹50,000</span>
              <span>₹25 Lakh</span>
              <span>₹50 Lakh</span>
            </div>
          </div>

          {/* Current Savings */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Current Savings Today</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="0"
                  max="20000000"
                  step="10000"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value)))}
                  className="w-32 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="1000000"
              step="10000"
              value={currentSavings}
              onChange={(e) => setCurrentSavings(Number(e.target.value))}
              className="w-full accent-[var(--tone-3a657a)] cursor-pointer"
            />
          </div>

          {/* Monthly Contribution */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Planned Monthly Contribution</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="0"
                  max="500000"
                  step="1000"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                  className="w-28 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
                <span className="text-[var(--ink)]/60 text-xs font-bold">/mo</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100000"
              step="1000"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
          </div>

          {/* Timeline in Years */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Target Horizon</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--blue)]/20 border border-[var(--border)] rounded">
                {targetDuration} Years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={targetDuration}
              onChange={(e) => setTargetDuration(Number(e.target.value))}
              className="w-full accent-[var(--tone-3a657a)] cursor-pointer"
            />
          </div>

          {/* Expected Return */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Expected Annual Return</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--yellow)] border border-[var(--border)] rounded">
                {expectedReturn}%
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="18"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full accent-[var(--primary)] cursor-pointer"
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className={`p-6 rounded-xl border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)] ${
              result.isOnTrack
                ? 'bg-[var(--lime)]'
                : 'bg-[var(--yellow)]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[var(--ink)]">
                ● Goal Readiness
              </span>
              {result.isOnTrack ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--border)] text-xs font-black shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ink)]" />
                  ON TRACK
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--primary)] text-[var(--surface)] border-2 border-[var(--border)] text-xs font-black shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                  <AlertCircle className="w-3.5 h-3.5 text-[var(--surface)]" />
                  SHORTFALL GAP
                </span>
              )}
            </div>

            <p className="text-xs font-black uppercase tracking-wider text-[var(--ink)]/70">Projected Accumulated Corpus</p>
            <div className="text-3xl sm:text-4xl font-black text-[var(--ink)] tracking-tight font-space-grotesk mt-1">
              {formatINR(result.projectedSavings)}
            </div>
            <p className="text-xs font-bold text-[var(--ink)]/80 mt-1">
              Target: <span className="font-black underline">{formatINR(targetAmount)}</span> in {targetDuration} years
            </p>

            {/* Required Monthly Contribution Callout */}
            <div className="mt-5 pt-4 border-t-2 border-[var(--border)]">
              <p className="text-xs text-[var(--ink)] font-black uppercase tracking-wider">
                Required Monthly Investment to Hit Goal Exactly:
              </p>
              <div className="flex items-baseline gap-1 mt-1 bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <span className="text-2xl sm:text-3xl font-black text-[var(--ink)] font-space-grotesk">
                  {formatINR(result.requiredMonthlyContribution)}
                </span>
                <span className="text-xs font-bold text-[var(--ink)]/60">/month</span>
              </div>

              {!result.isOnTrack && (
                <div className="mt-3 p-3 rounded-lg bg-[var(--surface)] border-2 border-[var(--border)] text-xs text-[var(--ink)] leading-relaxed font-bold shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                  Increase your monthly contribution by{' '}
                  <span className="font-black bg-[var(--primary)] text-[var(--surface)] px-1 py-0.5 rounded">
                    {formatINR(result.requiredMonthlyContribution - monthlyContribution)}/mo
                  </span>{' '}
                  to achieve this goal on schedule.
                </div>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--tone-f1ecdd)] border-2 border-[var(--border)] text-xs text-[var(--ink)] flex items-start gap-2.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <Info className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              <span className="font-black text-[var(--ink)]">Goal Architecture Tip: </span>
              Tagging specific investments to named milestones (such as &quot;Home Down Payment&quot; or &quot;Higher Education&quot;) dramatically improves savings consistency and protects retirement reserves.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--border)] text-[11px] font-bold text-[var(--ink)]/60 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 shrink-0 text-[var(--ink)]" />
        <span>
          Educational estimate only. Actual returns, interest rates, compounding frequency and market conditions may vary.
        </span>
      </div>
    </div>
  );
}
