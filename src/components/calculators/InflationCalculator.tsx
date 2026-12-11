'use client';

import React, { useState, useMemo } from 'react';
import { calculateInflation } from '../../lib/calculations';
import { formatINR } from '../../lib/formatters';
import { TrendingDown, HelpCircle, Info } from 'lucide-react';

interface InflationCalculatorProps {
  initialValues?: {
    currentAmount?: number;
    inflationRate?: number;
    years?: number;
  };
}

export function InflationCalculator({ initialValues }: InflationCalculatorProps) {
  const [currentAmount, setCurrentAmount] = useState<number>(
    initialValues?.currentAmount ?? 100000
  );
  const [inflationRate, setInflationRate] = useState<number>(
    initialValues?.inflationRate ?? 6
  );
  const [years, setYears] = useState<number>(initialValues?.years ?? 10);

  const result = useMemo(() => {
    return calculateInflation(currentAmount, inflationRate, years);
  }, [currentAmount, inflationRate, years]);

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[var(--primary)] border-2 border-[var(--border)] rounded-full inline-block" />
            <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] tracking-tight">
              Inflation & Purchasing Power Calculator
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-1">
            Discover why uninvested cash silently loses value over the years.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded bg-[var(--primary)] text-[var(--surface)] border-2 border-[var(--border)] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 self-start sm:self-auto">
          The Silent Tax
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Current Cost / Amount */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Current Cost / Living Expense</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="1000"
                  max="10000000"
                  step="5000"
                  value={currentAmount}
                  onChange={(e) => setCurrentAmount(Math.max(1000, Number(e.target.value)))}
                  className="w-32 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="5000"
              value={currentAmount}
              onChange={(e) => setCurrentAmount(Number(e.target.value))}
              className="w-full accent-[var(--primary)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹10,000</span>
              <span>₹5 Lakhs</span>
              <span>₹10 Lakhs</span>
            </div>
          </div>

          {/* Inflation Rate */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Annual Inflation Rate</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--primary)]/20 border border-[var(--border)] rounded">
                {inflationRate}%
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={inflationRate}
              onChange={(e) => setInflationRate(Number(e.target.value))}
              className="w-full accent-[var(--primary)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>3% (Low)</span>
              <span>6% (India Avg)</span>
              <span>10% (Lifestyle)</span>
            </div>
          </div>

          {/* Time in Years */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Time Horizon</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--lime)] border border-[var(--border)] rounded">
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
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>1 yr</span>
              <span>15 yrs</span>
              <span>35 yrs</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-xl bg-[var(--tone-f1ecdd)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
            <p className="text-xs font-black text-[var(--primary)] uppercase tracking-wider mb-1 font-mono">
              ● Estimated Future Cost
            </p>
            <div className="text-3xl sm:text-4xl font-black text-[var(--ink)] tracking-tight font-space-grotesk">
              {formatINR(result.futureCost)}
            </div>
            <p className="text-xs font-medium text-[var(--ink)] mt-2 leading-relaxed">
              What costs <span className="font-black underline">{formatINR(currentAmount)}</span> today
              will require approximately{' '}
              <span className="font-black text-[var(--primary)]">{formatINR(result.futureCost)}</span> in{' '}
              {years} years at {inflationRate}% annual inflation.
            </p>

            {/* Purchasing Power Loss Meter */}
            <div className="mt-5 pt-4 border-t-2 border-[var(--border)]">
              <div className="flex justify-between text-xs mb-1.5 font-black">
                <span className="text-[var(--ink)] uppercase tracking-wider">Purchasing Power Lost</span>
                <span className="text-[var(--primary)] font-mono font-black">
                  -{result.purchasingPowerLossPercent}%
                </span>
              </div>
              <div className="w-full h-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-full overflow-hidden p-0.5">
                <div
                  style={{ width: `${result.purchasingPowerLossPercent}%` }}
                  className="h-full bg-[var(--primary)] rounded-full transition-all duration-500"
                />
              </div>
              <p className="text-xs font-bold text-[var(--ink)]/80 mt-2">
                Uninvested cash of {formatINR(currentAmount)} will buy only{' '}
                <span className="font-black text-[var(--ink)] bg-[var(--yellow)] px-1 py-0.5 rounded border border-[var(--border)] font-mono">
                  {formatINR(result.equivalentTodayPower)}
                </span>{' '}
                worth of goods in {years} years.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] text-xs text-[var(--ink)] flex items-start gap-2.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <Info className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              <span className="font-black text-[var(--ink)]">The Inflation Defense: </span>
              To protect your family&apos;s purchasing power, long-term savings must compound faster than
              inflation through diversified equities, index funds, and productive assets.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--border)] text-[11px] font-bold text-[var(--ink)]/60 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 shrink-0 text-[var(--ink)]" />
        <span>
          Educational estimate only. Actual inflation rates vary by consumer category.
        </span>
      </div>
    </div>
  );
}
