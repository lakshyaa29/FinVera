'use client';

import React, { useState, useMemo } from 'react';
import { calculateSIP } from '../../lib/calculations';
import { formatINR } from '../../lib/formatters';
import { CalculatorGrowthChart } from './CalculatorGrowthChart';
import { Sparkles, Info, HelpCircle } from 'lucide-react';

interface SipCalculatorProps {
  initialValues?: {
    monthlySip?: number;
    years?: number;
    expectedReturn?: number;
  };
  compact?: boolean;
}

export function SipCalculator({ initialValues, compact = false }: SipCalculatorProps) {
  const [monthlySip, setMonthlySip] = useState<number>(initialValues?.monthlySip ?? 5000);
  const [years, setYears] = useState<number>(initialValues?.years ?? 10);
  const [expectedReturn, setExpectedReturn] = useState<number>(
    initialValues?.expectedReturn ?? 12
  );

  const result = useMemo(() => {
    return calculateSIP(monthlySip, years, expectedReturn);
  }, [monthlySip, years, expectedReturn]);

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
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[var(--blue)] border-2 border-[var(--border)] rounded-full inline-block" />
            <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] tracking-tight">
              SIP (Systematic Investment Plan) Calculator
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-1">
            Calculate your mutual fund wealth accumulation through disciplined monthly compounding.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded bg-[var(--blue)] text-[var(--surface)] border-2 border-[var(--border)] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 self-start sm:self-auto">
          Rupee Cost Averaging
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Monthly SIP Amount */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Monthly SIP Amount</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="100"
                  max="500000"
                  step="500"
                  value={monthlySip}
                  onChange={(e) => setMonthlySip(Math.max(100, Number(e.target.value)))}
                  className="w-28 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={monthlySip}
              onChange={(e) => setMonthlySip(Number(e.target.value))}
              className="w-full accent-[var(--tone-3a657a)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹500</span>
              <span>₹25,000</span>
              <span>₹50,000</span>
            </div>
          </div>

          {/* Investment Duration */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Investment Horizon</label>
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
              aria-label="Expected annual return"
              value={expectedReturn}
              onChange={(e) => setExpectedReturn(Number(e.target.value))}
              className="w-full accent-[var(--primary)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>0% (No growth)</span>
              <span>12% (Illustrative)</span>
              <span>25% (Upper input)</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-xl bg-[var(--blue)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
            <p className="text-xs font-black text-[var(--surface)] uppercase tracking-wider mb-1 font-mono">
              ● Estimated Final Corpus
            </p>
            <div className="text-3xl sm:text-4xl font-black text-[var(--surface)] tracking-tight font-space-grotesk">
              {formatINR(result.totalValue)}
            </div>
            <p className="text-xs font-bold text-[var(--surface)]/90 mt-1">
              From {formatINR(monthlySip)} invested every month across {years * 12} installments
            </p>

            <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t-2 border-[var(--border)]">
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <p className="text-[10px] uppercase tracking-wider font-black text-[var(--ink)]/70">Amount Invested</p>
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

            {result.totalInvested > 0 && (
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--yellow)] text-[var(--ink)] border-2 border-[var(--border)] text-xs font-black shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--ink)]" />
                <span>
                  Gain represents{' '}
                  {Math.round((result.estimatedReturns / result.totalValue) * 100)}% of your total wealth
                </span>
              </div>
            )}
          </div>

          {!compact && <CalculatorGrowthChart data={chartData} />}

          <div className="p-4 rounded-xl bg-[var(--tone-f1ecdd)] border-2 border-[var(--border)] text-xs text-[var(--ink)] flex items-start gap-2.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <Info className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              <span className="font-black text-[var(--ink)]">SIP Averaging Advantage: </span>
              Investing ₹{monthlySip.toLocaleString('en-IN')} automatically removes market-timing
              anxiety and buys more mutual fund units whenever markets take a dip.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--border)] text-[11px] font-bold text-[var(--ink)]/60 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 shrink-0 text-[var(--ink)]" />
        <span>
          Educational estimate only. Actual mutual fund returns and taxations will differ.
        </span>
      </div>
    </div>
  );
}
