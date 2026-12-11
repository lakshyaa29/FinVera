'use client';

import React, { useState, useMemo } from 'react';
import { calculateCompoundInterest } from '../../lib/calculations';
import { formatINR } from '../../lib/formatters';
import { CalculatorGrowthChart } from './CalculatorGrowthChart';
import { Sparkles, Info, HelpCircle } from 'lucide-react';

interface CompoundInterestCalcProps {
  initialValues?: {
    initialAmount?: number;
    monthlyContribution?: number;
    years?: number;
    expectedReturn?: number;
  };
  compact?: boolean;
}

export function CompoundInterestCalc({
  initialValues,
  compact = false,
}: CompoundInterestCalcProps) {
  const [initialAmount, setInitialAmount] = useState<number>(
    initialValues?.initialAmount ?? 25000
  );
  const [monthlyContribution, setMonthlyContribution] = useState<number>(
    initialValues?.monthlyContribution ?? 2500
  );
  const [years, setYears] = useState<number>(initialValues?.years ?? 10);
  const [expectedReturn, setExpectedReturn] = useState<number>(
    initialValues?.expectedReturn ?? 12
  );

  const result = useMemo(() => {
    return calculateCompoundInterest(
      initialAmount,
      monthlyContribution,
      years,
      expectedReturn
    );
  }, [initialAmount, monthlyContribution, years, expectedReturn]);

  const chartData = useMemo(() => {
    return result.yearlyBreakdown.map((item) => ({
      year: item.year,
      invested: item.totalInvested,
      returns: item.estimatedReturns,
      total: item.totalValue,
    }));
  }, [result]);

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      {/* Title & Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[var(--lime)] border-2 border-[var(--border)] rounded-full inline-block" />
            <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] tracking-tight">
              Compound Interest Calculator
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-1">
            See how recurring investments multiply exponentially over time through compounding.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded bg-[var(--yellow)] text-[var(--ink)] border-2 border-[var(--border)] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 self-start sm:self-auto">
          Monthly Compounding
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Inputs Section */}
        <div className="lg:col-span-6 space-y-4">
          {/* Initial Amount */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Initial Principal</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="0"
                  max="10000000"
                  step="5000"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value)))}
                  className="w-32 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="1000000"
              step="5000"
              value={initialAmount}
              onChange={(e) => setInitialAmount(Number(e.target.value))}
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹0</span>
              <span>₹5 Lakhs</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* Monthly Contribution */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Monthly Contribution</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="0"
                  max="200000"
                  step="500"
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
              max="50000"
              step="500"
              value={monthlyContribution}
              onChange={(e) => setMonthlyContribution(Number(e.target.value))}
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹0</span>
              <span>₹25,000</span>
              <span>₹50,000</span>
            </div>
          </div>

          {/* Duration in Years */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Investment Horizon</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--blue)]/20 border border-[var(--border)] rounded">
                {years} Years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="35"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[var(--tone-3a657a)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>1 yr</span>
              <span>15 yrs</span>
              <span>35 yrs</span>
            </div>
          </div>

          {/* Expected Annual Return */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Expected Annual Return</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--yellow)] border border-[var(--border)] rounded">
                {expectedReturn}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              step="0.5"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full accent-[var(--primary)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>3% (Savings)</span>
              <span>7% (FD)</span>
              <span>12% (Nifty 50)</span>
              <span>25%</span>
            </div>
          </div>
        </div>

        {/* Right Output & Results Cards */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Terminal Value Highlight */}
          <div className="p-6 rounded-xl bg-[var(--lime)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
            <p className="text-xs font-black text-[var(--ink)] uppercase tracking-wider mb-1 font-mono">
              ● Estimated Final Maturity Value
            </p>
            <div className="text-3xl sm:text-4xl font-black text-[var(--ink)] tracking-tight font-space-grotesk">
              {formatINR(result.totalValue)}
            </div>
            <p className="text-xs font-bold text-[var(--ink)]/80 mt-1">
              In {years} years at {expectedReturn}% expected compounding
            </p>

            {/* Split Metrics */}
            <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t-2 border-[var(--border)]">
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <p className="text-[10px] uppercase tracking-wider font-black text-[var(--ink)]/70">Total Principal</p>
                <p className="text-base sm:text-lg font-black text-[var(--ink)] font-mono mt-0.5">
                  {formatINR(result.totalInvested)}
                </p>
              </div>
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <p className="text-[10px] uppercase tracking-wider font-black text-[var(--ink)]/70">Wealth Gained</p>
                <p className="text-base sm:text-lg font-black text-[var(--tone-047857)] font-mono mt-0.5">
                  +{formatINR(result.estimatedReturns)}
                </p>
              </div>
            </div>

            {/* Wealth Multiplier Pill */}
            {result.totalInvested > 0 && (
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--border)] text-xs font-black shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--ink)]" />
                <span>
                  {(result.totalValue / result.totalInvested).toFixed(1)}x Wealth Multiplier
                </span>
              </div>
            )}
          </div>

          {/* Visual Growth Chart */}
          {!compact && <CalculatorGrowthChart data={chartData} />}

          {/* Educational Insight */}
          <div className="p-4 rounded-xl bg-[var(--tone-f1ecdd)] border-2 border-[var(--border)] text-xs text-[var(--ink)] flex items-start gap-2.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <Info className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              <span className="font-black text-[var(--ink)]">The Power of Compounding: </span>
              Your total estimated gain of {formatINR(result.estimatedReturns)} represents wealth created
              purely by return-on-returns, working for you while you sleep.
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="mt-6 pt-4 border-t-2 border-[var(--border)] text-[11px] font-bold text-[var(--ink)]/60 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 shrink-0 text-[var(--ink)]" />
        <span>
          Educational mathematical estimate only. Actual market returns, interest rates, and tax outcomes
          will vary.
        </span>
      </div>
    </div>
  );
}
