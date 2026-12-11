import type { SimulatedPortfolio } from '../types';
import { SIMULATED_ASSETS } from '../data/mockAssetsData';

export interface TradeOrder { assetId: string; action: 'BUY' | 'SELL'; units: number; }

export function validateOrder(body: unknown): TradeOrder {
  if (!body || typeof body !== 'object') throw new Error('Provide a valid order.');
  const order = body as Record<string, unknown>;
  if (order.action !== 'BUY' && order.action !== 'SELL') throw new Error('Action must be BUY or SELL.');
  if (typeof order.assetId !== 'string' || !SIMULATED_ASSETS.some(asset => asset.id === order.assetId)) throw new Error('Choose an available simulated asset.');
  if (typeof order.units !== 'number' || !Number.isSafeInteger(order.units) || order.units <= 0) throw new Error('Units must be a positive whole integer.');
  return { assetId: order.assetId, action: order.action, units: order.units };
}

/** The server owns asset identity and illustrative prices; client prices are ignored. */
export function applySimulatedTrade(current: SimulatedPortfolio, input: TradeOrder, transactionId: string, timestamp: string) {
  const order = validateOrder(input);
  const asset = SIMULATED_ASSETS.find(item => item.id === order.assetId)!;
  const total = Math.round(order.units * asset.currentPrice * 100) / 100;
  if (!Number.isFinite(total)) throw new Error('Order amount is too large.');
  const portfolio = structuredClone(current);
  const holding = portfolio.holdings[asset.id];
  if (order.action === 'BUY') {
    if (portfolio.virtualCash < total) throw new Error('Insufficient virtual cash to complete order.');
    const units = (holding?.units || 0) + order.units;
    if (!Number.isSafeInteger(units)) throw new Error('Position is too large.');
    const invested = (holding?.totalInvested || 0) + total;
    portfolio.virtualCash = Math.round((portfolio.virtualCash - total) * 100) / 100;
    portfolio.holdings[asset.id] = { assetId: asset.id, units, totalInvested: invested, avgBuyPrice: invested / units };
  } else {
    if (!holding || holding.units < order.units) throw new Error('You do not own enough units of this asset to sell.');
    portfolio.virtualCash = Math.round((portfolio.virtualCash + total) * 100) / 100;
    if (holding.units === order.units) delete portfolio.holdings[asset.id];
    else portfolio.holdings[asset.id] = { ...holding, units: holding.units - order.units, totalInvested: holding.totalInvested * (1 - order.units / holding.units) };
  }
  portfolio.transactions.unshift({ id: transactionId, timestamp, assetId: asset.id, assetSymbol: asset.symbol, assetName: asset.name, type: order.action, units: order.units, price: asset.currentPrice, totalAmount: total });
  return { portfolio, message: `Successfully ${order.action === 'BUY' ? 'purchased' : 'sold'} ${order.units} units of ${asset.symbol}.` };
}
