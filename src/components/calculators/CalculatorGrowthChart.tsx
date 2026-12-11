'use client';

import React, { useId, useState } from 'react';
import { formatINR } from '../../lib/formatters';

export interface ChartDataPoint { year: number; invested: number; returns: number; total: number; }
interface CalculatorGrowthChartProps { data: ChartDataPoint[]; title?: string; investedLabel?: string; returnsLabel?: string; }

export function CalculatorGrowthChart({ data, title = 'Wealth Growth Projection', investedLabel = 'Invested Principal', returnsLabel = 'Estimated Gains' }: CalculatorGrowthChartProps) {
  const headingId = useId();
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [showData, setShowData] = useState(false);
  if (!data?.length) return null;
  const displayPoints = data.length > 15 ? data.filter((_, i) => i === 0 || (i + 1) % Math.ceil(data.length / 10) === 0 || i === data.length - 1) : data;
  const active = displayPoints.find(point => point.year === selectedYear) || displayPoints[displayPoints.length - 1];
  const max = Math.max(...displayPoints.map(point => point.total), 1);
  const selectAdjacent = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = Math.min(index + 1, displayPoints.length - 1);
    else if (event.key === 'ArrowLeft') next = Math.max(index - 1, 0);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = displayPoints.length - 1;
    else return;
    event.preventDefault();
    setSelectedYear(displayPoints[next].year);
    const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button');
    buttons?.[next]?.focus();
  };
  return <section className="growth-chart" aria-labelledby={headingId}>
    <div className="growth-chart-heading">
      <div><p className="eyebrow text-[var(--muted)]">Your money over time</p><h4 id={headingId}>{title}</h4></div>
      <span className="growth-year">Year {active.year}</span>
    </div>
    <div className="growth-readout" aria-live="polite" aria-atomic="true">
      <div><span>Projected total</span><strong data-testid="chart-total">{formatINR(active.total)}</strong></div>
      <div><span><i className="chart-key chart-key-principal" />{investedLabel}</span><b>{formatINR(active.invested)}</b></div>
      <div><span><i className="chart-key chart-key-gains" />{returnsLabel}</span><b>{formatINR(active.returns)}</b></div>
    </div>
    <div className="growth-plot">
      <div className="growth-axis" aria-hidden="true"><span>{formatINR(max, true)}</span><span>{formatINR(max / 2, true)}</span><span>₹0</span></div>
      <div className="growth-bars" role="group" aria-label="Projection by year">
        {displayPoints.map((point, index) => {
          const height = Math.max(0, Math.min(100, point.total / max * 100));
          const investedShare = point.total > 0 ? Math.max(0, Math.min(100, point.invested / point.total * 100)) : 0;
          return <button type="button" key={point.year} className="growth-column" aria-label={`Year ${point.year}: total ${formatINR(point.total)}, principal ${formatINR(point.invested)}, gains ${formatINR(point.returns)}`} aria-pressed={active.year === point.year} onClick={() => setSelectedYear(point.year)} onFocus={() => setSelectedYear(point.year)} onKeyDown={event => selectAdjacent(event, index)}>
            <span className="growth-bar-track" aria-hidden="true"><span className="growth-bar" style={{ height: `${height}%` }}><span className="growth-bar-gains" style={{ height: `${100 - investedShare}%` }} /><span className="growth-bar-principal" style={{ height: `${investedShare}%` }} /></span></span>
            <span className="growth-column-label">Y{point.year}</span>
          </button>;
        })}
      </div>
    </div>
    <div className="growth-chart-footer"><p>Select a year. Use arrow keys to explore.</p><button type="button" onClick={() => setShowData(!showData)} aria-expanded={showData}> {showData ? 'Hide annual values' : 'View annual values'}</button></div>
    {showData && <div className="growth-data"><table><caption>Annual projection values</caption><thead><tr><th scope="col">Year</th><th scope="col">Principal</th><th scope="col">Gains</th><th scope="col">Total</th></tr></thead><tbody>{data.map(point => <tr key={point.year}><th scope="row">{point.year}</th><td>{formatINR(point.invested)}</td><td>{formatINR(point.returns)}</td><td>{formatINR(point.total)}</td></tr>)}</tbody></table></div>}
    <p className="growth-disclaimer">Illustrative projection. Actual investment returns vary.</p>
  </section>;
}
