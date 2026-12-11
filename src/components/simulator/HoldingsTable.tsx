'use client';

import React, { useState } from 'react';
import { PortfolioHolding, SimulatedTransaction } from '../../types';
import { SIMULATED_ASSETS } from '../../data/mockAssetsData';
import { formatINR, formatPercent } from '../../lib/formatters';
import { ArrowUpRight, ArrowDownLeft, History, Briefcase, Plus, Minus } from 'lucide-react';

interface HoldingsTableProps {
  holdings: Record<string, PortfolioHolding>;
  transactions: SimulatedTransaction[];
  onTradeClick: (assetId: string, mode: 'BUY' | 'SELL') => void;
}

export function HoldingsTable({ holdings, transactions, onTradeClick }: HoldingsTableProps) {
  const [activeTab, setActiveTab] = useState<'holdings' | 'history'>('holdings');

  const holdingsList = Object.values(holdings).filter((h) => h.units > 0);

  return (
    <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-5 sm:p-7 shadow-[4px_4px_0px_rgba(35,61,51,0.14)]">
      {/* Tabs Switcher */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-[var(--border)] mb-5">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveTab('holdings')}
            className={`nb-btn text-xs py-1.5 px-3.5 ${
              activeTab === 'holdings' ? 'nb-btn-primary' : 'nb-btn-secondary'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Active Holdings ({holdingsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`nb-btn text-xs py-1.5 px-3.5 ${
              activeTab === 'history' ? 'nb-btn-primary' : 'nb-btn-secondary'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Order History ({transactions.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'holdings' ? (
        holdingsList.length === 0 ? (
          <div className="text-center py-10 text-[var(--muted)]">
            <div className="w-12 h-12 rounded-lg bg-[var(--muted-light)] border-2 border-[var(--border)] text-[var(--ink)] flex items-center justify-center mx-auto mb-3 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
              <Briefcase className="w-6 h-6" />
            </div>
            <p className="font-display font-black text-base text-[var(--ink)]">No active positions yet</p>
            <p className="text-xs text-[var(--muted)] mt-1 max-w-sm mx-auto font-medium">
              Explore the asset catalog below and use your ₹1,00,000 cash balance to execute your first virtual trade!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[var(--border)] text-[var(--ink)] text-[10px] uppercase font-mono font-bold tracking-wider">
                  <th className="pb-3">Asset</th>
                  <th className="pb-3 text-right">Units</th>
                  <th className="pb-3 text-right">Avg Buy Price</th>
                  <th className="pb-3 text-right">Current Market</th>
                  <th className="pb-3 text-right">Total Value</th>
                  <th className="pb-3 text-right">Simulated Return</th>
                  <th className="pb-3 text-right">Quick Order</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 border-b-2 border-[var(--border)] divide-[var(--ink)]/20 font-mono">
                {holdingsList.map((h) => {
                  const asset = SIMULATED_ASSETS.find((a) => a.id === h.assetId);
                  const curPrice = asset ? asset.currentPrice : h.avgBuyPrice;
                  const curValue = h.units * curPrice;
                  const pnl = curValue - h.totalInvested;
                  const pnlPercent = h.totalInvested > 0 ? (pnl / h.totalInvested) * 100 : 0;
                  const isProfit = pnl >= 0;

                  return (
                    <tr key={h.assetId} className="hover:bg-[var(--surface-raised)] transition-colors">
                      <td className="py-3.5 pr-2 font-sans">
                        <div className="font-display font-black text-[var(--ink)] text-sm">
                          {asset?.symbol || h.assetId}
                        </div>
                        <div className="text-[11px] text-[var(--muted)] font-medium">{asset?.name}</div>
                      </td>
                      <td className="py-3.5 text-right font-bold text-[var(--ink)]">{h.units}</td>
                      <td className="py-3.5 text-right text-[var(--muted)]">{formatINR(h.avgBuyPrice)}</td>
                      <td className="py-3.5 text-right font-bold text-[var(--ink)]">{formatINR(curPrice)}</td>
                      <td className="py-3.5 text-right font-black text-[var(--ink)]">
                        {formatINR(curValue)}
                      </td>
                      <td
                        className={`py-3.5 text-right font-bold ${
                          isProfit ? 'text-[var(--ink)]' : 'text-[var(--negative)]'
                        }`}
                      >
                        <div>
                          {isProfit ? '+' : ''}
                          {formatINR(pnl)}
                        </div>
                        <div className="text-[10px]">
                          {isProfit ? '▲ +' : '▼ '}
                          {formatPercent(pnlPercent)}
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-sans">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onTradeClick(h.assetId, 'BUY')}
                            className="px-2.5 py-1 rounded bg-[var(--lime)] border-2 border-[var(--border)] text-[var(--ink)] font-display font-bold text-xs shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all cursor-pointer flex items-center gap-0.5"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Buy</span>
                          </button>
                          <button
                            onClick={() => onTradeClick(h.assetId, 'SELL')}
                            className="px-2.5 py-1 rounded bg-[var(--coral)] border-2 border-[var(--border)] text-[var(--ink)] font-display font-bold text-xs shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all cursor-pointer flex items-center gap-0.5"
                          >
                            <Minus className="w-3 h-3" />
                            <span>Sell</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      ) : transactions.length === 0 ? (
        <div className="text-center py-10 text-[var(--muted)]">
          <div className="w-12 h-12 rounded-lg bg-[var(--muted-light)] border-2 border-[var(--border)] text-[var(--ink)] flex items-center justify-center mx-auto mb-3 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
            <History className="w-6 h-6" />
          </div>
          <p className="font-display font-black text-base text-[var(--ink)]">No transaction records yet</p>
          <p className="text-xs text-[var(--muted)] mt-1 font-medium">
            Every buy/sell order you trigger will be logged here with price and timestamp.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[var(--border)] text-[var(--ink)] text-[10px] uppercase font-mono font-bold tracking-wider">
                <th className="pb-3">Type</th>
                <th className="pb-3">Asset</th>
                <th className="pb-3 text-right">Units</th>
                <th className="pb-3 text-right">Exec Price</th>
                <th className="pb-3 text-right">Total Outflow/Inflow</th>
                <th className="pb-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 border-b-2 border-[var(--border)] divide-[var(--ink)]/20 font-mono">
              {transactions.map((tx) => {
                const isBuy = tx.type === 'BUY';
                const formattedDate = new Date(tx.timestamp).toLocaleDateString('en-IN', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <tr key={tx.id} className="hover:bg-[var(--surface-raised)] transition-colors">
                    <td className="py-3 font-sans">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-display font-black px-2 py-0.5 rounded border-2 border-[var(--border)] ${
                          isBuy
                            ? 'bg-[var(--lime)] text-[var(--ink)]'
                            : 'bg-[var(--coral)] text-[var(--ink)]'
                        }`}
                      >
                        {isBuy ? (
                          <ArrowDownLeft className="w-3 h-3" />
                        ) : (
                          <ArrowUpRight className="w-3 h-3" />
                        )}
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3 font-sans">
                      <span className="font-display font-black text-[var(--ink)]">{tx.assetSymbol}</span>
                    </td>
                    <td className="py-3 text-right font-bold text-[var(--ink)]">{tx.units}</td>
                    <td className="py-3 text-right text-[var(--muted)]">{formatINR(tx.price)}</td>
                    <td className="py-3 text-right font-black text-[var(--ink)]">
                      {formatINR(tx.totalAmount)}
                    </td>
                    <td className="py-3 text-right text-[var(--muted)] text-xs font-mono">
                      {formattedDate}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
