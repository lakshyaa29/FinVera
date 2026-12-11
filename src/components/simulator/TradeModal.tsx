'use client';

import React, { useState } from 'react';
import { SimulatedAsset, PortfolioHolding } from '../../types';
import { formatINR } from '../../lib/formatters';
import { X, ArrowRight, AlertCircle } from 'lucide-react';

interface TradeModalProps {
  isOpen: boolean;
  asset: SimulatedAsset | null;
  mode: 'BUY' | 'SELL';
  virtualCash: number;
  existingHolding?: PortfolioHolding;
  onClose: () => void;
  onExecute: (units: number) => Promise<{ success: boolean; message: string }>;
}

export function TradeModal({
  isOpen,
  asset,
  mode,
  virtualCash,
  existingHolding,
  onClose,
  onExecute,
}: TradeModalProps) {
  const [units, setUnits] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !asset) return null;

  const totalCost = units * asset.currentPrice;
  const maxCanBuy = Math.floor(virtualCash / asset.currentPrice);
  const maxCanSell = existingHolding ? existingHolding.units : 0;

  const isBuy = mode === 'BUY';
  const isValid =
    Number.isSafeInteger(units) && units > 0 && (isBuy ? totalCost <= virtualCash : units <= maxCanSell);

  const handleConfirm = async () => {
    if (!isValid || isSubmitting) return;
    setError('');
    setIsSubmitting(true);
    try {
      const result = await onExecute(units);
      if (result.success) onClose();
      else setError(result.message);
    } catch { setError('The order could not be confirmed. Check your portfolio before retrying.'); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--scrim)]/60 backdrop-blur-xs animate-in fade-in duration-100">
      <div className="w-full max-w-md bg-[var(--surface)] border-3 border-[var(--border)] rounded-xl p-6 shadow-[8px_8px_0px_rgba(35,61,51,0.14)] relative">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-[var(--border)] mb-5">
          <div className="flex items-center gap-2.5">
            <span
              className={`font-mono text-xs font-black px-2.5 py-0.5 rounded border-2 border-[var(--border)] ${
                isBuy
                  ? 'bg-[var(--lime)] text-[var(--ink)]'
                  : 'bg-[var(--coral)] text-[var(--ink)]'
              }`}
            >
              {mode} ORDER
            </span>
            <span className="font-display font-black text-lg text-[var(--ink)]">{asset.symbol}</span>
          </div>

          <button
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close order"
            className="p-1 rounded border-2 border-[var(--border)] hover:bg-[var(--muted-light)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-[var(--ink)]" />
          </button>
        </div>

        {/* Asset Details Card */}
        <div className="p-4 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] mb-5 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-display font-black text-sm text-[var(--ink)]">{asset.name}</p>
              <p className="text-xs text-[var(--muted)] font-bold">{asset.category.toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p className="text-base font-mono font-black text-[var(--ink)]">
                {formatINR(asset.currentPrice)}
              </p>
              <p
                className={`font-mono text-xs font-bold ${
                  asset.changePercent >= 0 ? 'text-[var(--ink)]' : 'text-[var(--negative)]'
                }`}
              >
                {asset.changePercent >= 0 ? '▲ +' : '▼ '}
                {asset.changePercent}%
              </p>
            </div>
          </div>

          {existingHolding && (
            <div className="text-xs text-[var(--ink)] pt-2 border-t border-[var(--border)]/20 flex justify-between font-bold">
              <span>Owned Position:</span>
              <span className="font-mono">
                {existingHolding.units} units (Avg {formatINR(existingHolding.avgBuyPrice)})
              </span>
            </div>
          )}
        </div>

        {/* Units Input & Quick Buttons */}
        <div className="space-y-3 mb-5">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-display font-bold text-[var(--ink)]">
              <label>Number of Units</label>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {isBuy ? `Max Buy: ${maxCanBuy} units` : `Max Sell: ${maxCanSell} units`}
              </span>
            </div>
            <input
              type="number"
              aria-label="Number of units"
              disabled={isSubmitting}
              step="1"
              min="1"
              max={isBuy ? maxCanBuy : maxCanSell}
              value={units}
              onChange={(e) => setUnits(Math.max(1, Number(e.target.value)))}
              className="nb-input w-full p-2.5 font-mono font-bold text-base"
            />
          </div>

          {/* Quick Presets */}
          <div className="flex gap-2">
            {[1, 5, 10, 25].map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={isSubmitting}
                onClick={() => setUnits(preset)}
                className="flex-1 py-1.5 text-xs font-mono font-bold rounded border-2 border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-raised)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] transition-all cursor-pointer"
              >
                +{preset}
              </button>
            ))}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setUnits(isBuy ? Math.max(1, maxCanBuy) : Math.max(1, maxCanSell))}
              className="flex-1 py-1.5 text-xs font-mono font-black rounded border-2 border-[var(--border)] bg-[var(--yellow)] text-[var(--ink)] shadow-[2px_2px_0px_rgba(35,61,51,0.14)] transition-all cursor-pointer"
            >
              MAX
            </button>
          </div>
        </div>

        {/* Total Cost & Validation */}
        <div className="p-3.5 rounded-lg bg-[var(--surface-raised)] border-2 border-[var(--border)] mb-5 space-y-1 shadow-[2px_2px_0px_rgba(35,61,51,0.14)]">
          <div className="flex justify-between text-xs text-[var(--ink)] font-bold">
            <span>{isBuy ? 'Total Investment Outflow' : 'Total Proceeds'}</span>
            <span className="text-base font-mono font-black">
              {formatINR(totalCost)}
            </span>
          </div>
          <div className="flex justify-between text-xs text-[var(--muted)] font-mono">
            <span>Virtual Cash Available</span>
            <span className="font-bold text-[var(--ink)]">{formatINR(virtualCash)}</span>
          </div>

          {!isValid && (
            <div className="pt-2 text-xs text-[var(--negative)] flex items-center gap-1.5 font-bold">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isBuy
                  ? 'Insufficient virtual cash for this purchase.'
                  : 'Insufficient units owned to sell this quantity.'}
              </span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleConfirm}
          disabled={!isValid || isSubmitting}
          className={`nb-btn w-full py-3.5 text-sm ${
            isValid
              ? isBuy
                ? 'nb-btn-primary'
                : 'nb-btn-coral'
              : 'bg-[var(--muted-light)] text-[var(--muted)] border-2 border-[var(--border)] shadow-none cursor-not-allowed'
          }`}
        >
          <span>{isSubmitting ? 'Saving your order…' : isBuy ? `CONFIRM BUY • ${units} UNITS` : `CONFIRM SELL • ${units} UNITS`}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}

        <p className="text-[11px] font-mono text-[var(--muted)] text-center mt-3">
          Virtual simulation order • Zero real funds involved
        </p>
      </div>
    </div>
  );
}
