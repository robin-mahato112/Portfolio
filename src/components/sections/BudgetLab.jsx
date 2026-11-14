'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { portfolio } from '../../data/portfolioContent.js';

export default function BudgetLab() {
  const [balance, setBalance] = useState(680);
  const [days, setDays] = useState(9);
  const [protectedCost, setProtectedCost] = useState(300);
  const remaining = balance - protectedCost;
  const daily = Math.floor(Math.max(0, remaining) / days);
  const currency = (value) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="budget-demo">
      <div className="demo-heading"><p>{portfolio.lab.heading}</p><button className="icon-button" type="button" title="Reset calculator" aria-label="Reset calculator" onClick={() => { setBalance(680); setDays(9); setProtectedCost(300); }}><RotateCcw size={16} aria-hidden="true" /></button></div>
      <div className="demo-body">
        <div className="lab-controls">
          <label><span>Balance <strong>{currency(balance)}</strong></span><input type="range" min="200" max="1800" step="20" value={balance} onChange={(event) => setBalance(Number(event.target.value))} /></label>
          <label><span>Protected essentials <strong>{currency(protectedCost)}</strong></span><input type="range" min="0" max="1200" step="20" value={protectedCost} onChange={(event) => setProtectedCost(Number(event.target.value))} /></label>
          <label><span>Days to payday <strong>{days}</strong></span><input type="range" min="1" max="14" value={days} onChange={(event) => setDays(Number(event.target.value))} /></label>
        </div>
        <output className={remaining < 0 ? 'lab-result shortfall' : 'lab-result'} aria-live="polite"><span>Available per day</span><strong>{currency(daily)}</strong><small>{remaining < 0 ? `${currency(-remaining)} short of covering essentials` : `${currency(remaining)} left after essentials`}</small></output>
      </div>
      <p className="lab-note">{portfolio.lab.note}</p>
    </div>
  );
}
