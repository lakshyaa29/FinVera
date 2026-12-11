'use client';

import React, { useState, useMemo } from 'react';
import { calculateEMI } from '../../lib/calculations';
import { formatINR } from '../../lib/formatters';
import { HelpCircle, Info, CreditCard } from 'lucide-react';

interface EmiCalculatorProps {
  initialValues?: {
    loanAmount?: number;
    interestRate?: number;
    loanDuration?: number;
  };
}

export function EmiCalculator({ initialValues }: EmiCalculatorProps) {
  const [loanAmount, setLoanAmount] = useState<number>(initialValues?.loanAmount ?? 2500000);
  const [interestRate, setInterestRate] = useState<number>(initialValues?.interestRate ?? 8.5);
  const [loanDuration, setLoanDuration] = useState<number>(initialValues?.loanDuration ?? 20);

  const result = useMemo(() => {
    return calculateEMI(loanAmount, interestRate, loanDuration);
  }, [loanAmount, interestRate, loanDuration]);

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-[var(--border)]">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[var(--yellow)] border-2 border-[var(--border)] rounded-full inline-block" />
            <h3 className="text-xl sm:text-2xl font-black font-space-grotesk text-[var(--ink)] tracking-tight">
              Loan EMI & Interest Calculator
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink)]/75 mt-1">
            Calculate your exact monthly installments and uncover the true interest cost of loans.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded bg-[var(--yellow)] text-[var(--ink)] border-2 border-[var(--border)] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(35,61,51,0.14)] shrink-0 self-start sm:self-auto">
          Reducing Balance
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-4">
          {/* Loan Amount */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Loan Principal Amount</label>
              <div className="flex items-center gap-1 font-mono font-black text-[var(--ink)] text-sm">
                <span>₹</span>
                <input
                  type="number"
                  min="10000"
                  max="50000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(10000, Number(e.target.value)))}
                  className="w-32 bg-[var(--surface)] border-2 border-[var(--border)] px-2.5 py-1 rounded-lg text-right text-[var(--ink)] font-bold font-mono focus:outline-none focus:bg-[var(--tone-f1ecdd)] shadow-[1px_1px_0px_rgba(35,61,51,0.14)]"
                />
              </div>
            </div>
            <input
              type="range"
              min="50000"
              max="10000000"
              step="50000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-[var(--warning)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>₹50,000</span>
              <span>₹50 Lakhs</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Annual Interest Rate</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--yellow)] border border-[var(--border)] rounded">
                {interestRate}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="0.25"
              aria-label="Annual loan interest rate"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-[var(--warning)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>8.5% (Home)</span>
              <span>10.5% (Car)</span>
              <span>15% (Personal)</span>
            </div>
          </div>

          {/* Loan Duration */}
          <div className="space-y-2.5 bg-[var(--surface-raised)] p-4 rounded-xl border-2 border-[var(--border)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <div className="flex justify-between items-center text-xs">
              <label className="font-black uppercase tracking-wider text-[var(--ink)]">Loan Tenure</label>
              <span className="font-mono font-black text-[var(--ink)] text-sm px-2 py-0.5 bg-[var(--lime)] border border-[var(--border)] rounded">
                {loanDuration} Years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={loanDuration}
              onChange={(e) => setLoanDuration(Number(e.target.value))}
              className="w-full accent-[var(--positive)] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[var(--ink)]/60 font-bold font-mono">
              <span>1 yr</span>
              <span>15 yrs</span>
              <span>30 yrs</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-xl bg-[var(--surface-raised)] border-3 border-[var(--border)] shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
            <p className="text-xs font-black text-[var(--ink)] uppercase tracking-wider mb-1 font-mono">
              ● Monthly EMI Payment
            </p>
            <div className="text-3xl sm:text-4xl font-black text-[var(--ink)] tracking-tight font-space-grotesk">
              {formatINR(result.monthlyEmi)}
              <span className="text-sm font-bold text-[var(--ink)]/60 ml-1">/month</span>
            </div>
            <p className="text-xs font-bold text-[var(--ink)]/70 mt-1">
              For {loanDuration * 12} monthly installments
            </p>

            <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t-2 border-[var(--border)]">
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <p className="text-[10px] uppercase tracking-wider font-black text-[var(--primary)]">Total Interest</p>
                <p className="text-base sm:text-lg font-black text-[var(--primary)] font-mono mt-0.5">
                  {formatINR(result.totalInterest)}
                </p>
              </div>
              <div className="bg-[var(--surface)] border-2 border-[var(--border)] p-3 rounded-lg shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
                <p className="text-[10px] uppercase tracking-wider font-black text-[var(--ink)]/70">Total Repaid</p>
                <p className="text-base sm:text-lg font-black text-[var(--ink)] font-mono mt-0.5">
                  {formatINR(result.totalPayment)}
                </p>
              </div>
            </div>

            {/* Principal vs Interest Ratio Bar */}
            <div className="mt-5 pt-4 border-t-2 border-[var(--border)]">
              <div className="flex justify-between text-xs mb-1.5 font-black">
                <span className="text-[var(--ink)]">Principal: {Math.round(result.principalPercent)}%</span>
                <span className="text-[var(--primary)]">Interest: {Math.round(result.interestPercent)}%</span>
              </div>
              <div className="w-full h-4 bg-[var(--surface)] border-2 border-[var(--border)] rounded-full overflow-hidden flex p-0.5">
                <div
                  style={{ width: `${result.principalPercent}%` }}
                  className="h-full bg-[var(--lime)] rounded-l-full"
                />
                <div
                  style={{ width: `${result.interestPercent}%` }}
                  className="h-full bg-[var(--primary)] rounded-r-full"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--tone-f1ecdd)] border-2 border-[var(--border)] text-xs text-[var(--ink)] flex items-start gap-2.5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <Info className="w-4 h-4 text-[var(--ink)] shrink-0 mt-0.5" />
            <div className="font-medium leading-relaxed">
              <span className="font-black text-[var(--ink)]">Prepayment Advantage: </span>
              Prepaying just 1 extra monthly EMI each year on a 20-year home loan can shave off up to 4
              years of tenure and save multiple lakhs in pure interest.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t-2 border-[var(--border)] text-[11px] font-bold text-[var(--ink)]/60 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 shrink-0 text-[var(--ink)]" />
        <span>
          Educational estimate based on monthly reducing balance formula. Loan processing fees not included.
        </span>
      </div>
    </div>
  );
}
