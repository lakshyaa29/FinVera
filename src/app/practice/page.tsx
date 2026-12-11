'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '../../components/layout/AppShell';
import { useUserState } from '../../context/UserStateContext';
import { SIMULATED_ASSETS } from '../../data/mockAssetsData';
import { PortfolioSummary } from '../../components/simulator/PortfolioSummary';
import { HoldingsTable } from '../../components/simulator/HoldingsTable';
import { TradeModal } from '../../components/simulator/TradeModal';
import { formatINR } from '../../lib/formatters';
import { Target, ArrowRight, Plus, Minus, Check } from 'lucide-react';
import { AssetTypeIcon } from '../../components/graphics/FinVeraGraphics';

export default function PracticePage() {
  const { portfolio, buyAsset, sellAsset } = useUserState();
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [tradeMode, setTradeMode] = useState<'BUY' | 'SELL'>('BUY');
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const activeAsset = SIMULATED_ASSETS.find((a) => a.id === selectedAssetId) || null;
  const activeHolding = selectedAssetId ? portfolio.holdings[selectedAssetId] : undefined;

  const handleOpenTrade = (assetId: string, mode: 'BUY' | 'SELL') => {
    setSelectedAssetId(assetId);
    setTradeMode(mode);
    setIsTradeModalOpen(true);
    setFeedbackMessage(null);
  };

  const handleExecuteTrade = async (units: number) => {
    if (!activeAsset) return { success: false, message: 'Select an asset first.' };

    if (tradeMode === 'BUY') {
      const res = await buyAsset(
        activeAsset.id,
        activeAsset.symbol,
        activeAsset.name,
        units,
        activeAsset.currentPrice
      );
      if (res.success) setFeedbackMessage(res.message);
      return res;
    } else {
      const res = await sellAsset(activeAsset.id, units, activeAsset.currentPrice);
      if (res.success) setFeedbackMessage(res.message);
      return res;
    }
  };

  return (
    <AppShell>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[var(--border)]">
          <div>
            <span className="nb-tag bg-[var(--lime)] text-[var(--ink)] mb-2">
              SIMULATED INVESTING PLAYGROUND
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-[var(--ink)] tracking-tight">
              Your investing playground
            </h1>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 font-medium">
              Try investing with ₹1,00,000 in virtual money. Explore assets, make practice trades, and learn as you go.
            </p>
          </div>

          <Link
            href="/practice/missions"
            className="nb-btn nb-btn-yellow text-xs self-start sm:self-auto py-2.5 px-4"
          >
            <Target className="w-4 h-4 text-[var(--ink)]" />
            <span>Money Missions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Feedback Alert if trade executed */}
        {feedbackMessage && (
          <div className="p-3.5 rounded-lg bg-[var(--lime)] border-2 border-[var(--border)] text-[var(--ink)] text-xs font-display font-black flex items-center gap-2 shadow-[3px_3px_0px_rgba(35,61,51,0.14)]">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{feedbackMessage}</span>
          </div>
        )}

        {/* 1. Portfolio Net Worth Summary */}
        <PortfolioSummary portfolio={portfolio} />

        {/* 2. Active Holdings & Transactions Table */}
        <HoldingsTable
          holdings={portfolio.holdings}
          transactions={portfolio.transactions}
          onTradeClick={handleOpenTrade}
        />

        {/* 3. Market Assets Catalog */}
        <div className="bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 sm:p-7 shadow-[4px_4px_0px_rgba(35,61,51,0.14)] space-y-5">
          <div className="flex items-center justify-between pb-3.5 border-b-2 border-[var(--border)]">
            <div>
              <h3 className="font-display font-black text-xl text-[var(--ink)]">MARKET ASSET CATALOG</h3>
              <p className="text-xs text-[var(--muted)] font-medium">
                Simulated Indian equities, sovereign gold bonds, and index funds with live price math.
              </p>
            </div>
            <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-[var(--yellow)] border-2 border-[var(--border)]">
              {SIMULATED_ASSETS.length} Assets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SIMULATED_ASSETS.map((asset) => {
              const holding = portfolio.holdings[asset.id];
              const isProfit = asset.changePercent >= 0;
              const assetIconType =
                asset.category.toLowerCase().includes('gold')
                  ? 'gold'
                  : asset.category.toLowerCase().includes('debt')
                  ? 'debt'
                  : asset.category.toLowerCase().includes('etf') || asset.category.toLowerCase().includes('index')
                  ? 'etf'
                  : 'equity';

              return (
                <div
                  key={asset.id}
                  className="p-5 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] hover:bg-[var(--surface)] shadow-[3px_3px_0px_rgba(35,61,51,0.14)] hover:shadow-[5px_5px_0px_rgba(35,61,51,0.14)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <AssetTypeIcon type={assetIconType} />
                        <div>
                          <span className="font-display font-black text-sm text-[var(--ink)]">
                            {asset.symbol}
                          </span>
                          <h4 className="text-xs text-[var(--muted)] font-bold line-clamp-1">
                            {asset.name}
                          </h4>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)]">
                        {asset.category}
                      </span>
                    </div>

                    <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2 mb-3 font-medium">
                      {asset.description}
                    </p>

                    <div className="flex items-baseline justify-between pt-2.5 border-t-2 border-[var(--border)]/20 mb-3 font-mono">
                      <div>
                        <span className="text-lg font-black text-[var(--ink)]">
                          {formatINR(asset.currentPrice)}
                        </span>
                        <span
                          className={`text-xs ml-2 font-black ${
                            isProfit ? 'text-[var(--ink)]' : 'text-[var(--negative)]'
                          }`}
                        >
                          {isProfit ? '▲ +' : '▼ '}
                          {asset.changePercent}%
                        </span>
                      </div>
                      <span className="text-[11px] text-[var(--muted)] font-bold">{asset.navOrPe}</span>
                    </div>

                    {holding && holding.units > 0 && (
                      <div className="mb-3 text-[11px] text-[var(--ink)] bg-[var(--lime)] px-2.5 py-1 rounded border-2 border-[var(--border)] flex justify-between font-bold">
                        <span>Owned:</span>
                        <span className="font-mono">{holding.units} units</span>
                      </div>
                    )}
                  </div>

                  {/* Buy / Sell Quick Buttons */}
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => handleOpenTrade(asset.id, 'BUY')}
                      className="flex-1 py-1.5 px-3 rounded bg-[var(--lime)] text-[var(--ink)] border-2 border-[var(--border)] font-display font-bold text-xs shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Buy</span>
                    </button>

                    {holding && holding.units > 0 && (
                      <button
                        onClick={() => handleOpenTrade(asset.id, 'SELL')}
                        className="flex-1 py-1.5 px-3 rounded bg-[var(--coral)] text-[var(--ink)] border-2 border-[var(--border)] font-display font-bold text-xs shadow-[2px_2px_0px_rgba(35,61,51,0.14)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_rgba(35,61,51,0.14)] transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Sell</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trade Execution Modal */}
        <TradeModal
          key={`${selectedAssetId}-${tradeMode}-${isTradeModalOpen}`}
          isOpen={isTradeModalOpen}
          asset={activeAsset}
          mode={tradeMode}
          virtualCash={portfolio.virtualCash}
          existingHolding={activeHolding}
          onClose={() => setIsTradeModalOpen(false)}
          onExecute={handleExecuteTrade}
        />
      </div>
    </AppShell>
  );
}
