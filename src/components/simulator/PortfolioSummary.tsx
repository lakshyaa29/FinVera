'use client';

import React from 'react';
import { SimulatedPortfolio } from '../../types';
import { SIMULATED_ASSETS } from '../../data/mockAssetsData';
import { formatINR, formatPercent } from '../../lib/formatters';
import { ShieldCheck, TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react';

interface PortfolioSummaryProps {
  portfolio: SimulatedPortfolio;
}

export function PortfolioSummary({ portfolio }: PortfolioSummaryProps) {
  // Calculate total current holdings value
  let totalHoldingsValue = 0;
  let totalInvested = 0;

  Object.values(portfolio.holdings).forEach((h) => {
    const asset = SIMULATED_ASSETS.find((a) => a.id === h.assetId);
    const currentPrice = asset ? asset.currentPrice : h.avgBuyPrice;
    totalHoldingsValue += h.units * currentPrice;
    totalInvested += h.totalInvested;
  });

  const totalNetWorth = portfolio.virtualCash + totalHoldingsValue;
  const unrealizedPnL = totalHoldingsValue - totalInvested;
  const pnlPercent = totalInvested > 0 ? (unrealizedPnL / totalInvested) * 100 : 0;
  const isProfit = unrealizedPnL >= 0;

  const cashPercent = totalNetWorth > 0 ? Math.round((portfolio.virtualCash / totalNetWorth) * 100) : 100;
  const investedPercent = 100 - cashPercent;

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[5px_5px_0px_rgba(35,61,51,0.14)]">
      {/* Simulation Safety Warning */}
      <div className="mb-6 p-3 rounded-lg bg-[var(--yellow)] border-2 border-[var(--border)] flex items-center justify-between gap-3 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
        <div className="flex items-center gap-2 text-xs text-[var(--ink)] font-display font-black">
          <ShieldCheck className="w-4 h-4 text-[var(--ink)] shrink-0" />
          <span>VIRTUAL SIMULATION SANDBOX — 100% RISK-FREE PRACTICE</span>
        </div>
        <span className="hidden sm:inline-block font-mono text-[10px] font-black px-2 py-0.5 rounded bg-[var(--ink)] text-[var(--surface)] uppercase">
          EDUCATIONAL
        </span>
      </div>

      {/* Main Net Worth Header Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Virtual Net Worth */}
        <div className="p-4 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1 font-bold">
            <PieChart className="w-3.5 h-3.5 text-[var(--ink)]" />
            <span>Virtual Net Worth</span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-black text-[var(--ink)]">{formatINR(totalNetWorth)}</p>
          <p className="font-mono text-[11px] text-[var(--muted)] mt-1 font-bold">Total Portfolio Value</p>
        </div>

        {/* Liquid Virtual Cash */}
        <div className="p-4 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1 font-bold">
            <Wallet className="w-3.5 h-3.5 text-[var(--positive)]" />
            <span>Virtual Cash Balance</span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-black text-[var(--ink)]">
            {formatINR(portfolio.virtualCash)}
          </p>
          <p className="font-mono text-[11px] text-[var(--muted)] mt-1 font-bold">{cashPercent}% Unallocated Cash</p>
        </div>

        {/* Invested Holdings Value */}
        <div className="p-4 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1 font-bold">
            <TrendingUp className="w-3.5 h-3.5 text-[var(--tone-3a657a)]" />
            <span>Holdings Market Value</span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-black text-[var(--ink)]">
            {formatINR(totalHoldingsValue)}
          </p>
          <p className="font-mono text-[11px] text-[var(--muted)] mt-1 font-bold">Cost Basis: {formatINR(totalInvested)}</p>
        </div>

        {/* Unrealized Profit / Loss */}
        <div className="p-4 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1 font-bold">
            {isProfit ? (
              <TrendingUp className="w-3.5 h-3.5 text-[var(--positive)]" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-[var(--negative)]" />
            )}
            <span>Simulated P&L</span>
          </div>
          <p
            className={`text-2xl sm:text-3xl font-display font-black ${
              isProfit ? 'text-[var(--ink)]' : 'text-[var(--negative)]'
            }`}
          >
            {isProfit ? '+' : ''}
            {formatINR(unrealizedPnL)}
          </p>
          <p
            className={`font-mono text-[11px] font-bold mt-1 ${
              isProfit ? 'text-[var(--ink)]' : 'text-[var(--negative)]'
            }`}
          >
            {isProfit ? '▲ +' : '▼ '}
            {formatPercent(pnlPercent)} return
          </p>
        </div>
      </div>

      {/* Asset Allocation Proportion Ribbon */}
      <div className="mt-5 pt-4 border-t-2 border-[var(--border)] space-y-2">
        <div className="flex justify-between text-xs font-mono font-bold text-[var(--ink)]">
          <span>Asset Allocation</span>
          <span>Cash: {cashPercent}% • Invested: {investedPercent}%</span>
        </div>
        <div className="w-full h-4 bg-[var(--muted-light)] border-2 border-[var(--border)] rounded-sm overflow-hidden flex">
          <div style={{ width: `${cashPercent}%` }} className="h-full bg-[var(--lime)]" title={`Cash: ${cashPercent}%`} />
          <div style={{ width: `${investedPercent}%` }} className="h-full bg-[var(--blue)]" title={`Invested: ${investedPercent}%`} />
        </div>
      </div>
    </div>
  );
}
