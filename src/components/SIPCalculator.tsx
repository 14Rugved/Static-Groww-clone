import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SIPCalculator: React.FC = () => {
  const [monthlyInv, setMonthlyInv] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const calculateReturns = () => {
    const i = rate / 12 / 100;
    const n = years * 12;
    const totalValue = monthlyInv * (((Math.pow(1 + i, n)) - 1) / i) * (1 + i);
    const investedAmount = monthlyInv * n;
    const estReturns = totalValue - investedAmount;
    return { investedAmount, estReturns, totalValue };
  };

  const { investedAmount, estReturns, totalValue } = calculateReturns();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="calculator-box"
    >
      <h2>SIP Calculator</h2>
      
      <div className="calc-content">
        <div className="inputs">
          <div className="input-group">
            <div className="label-row">
              <label>Monthly investment</label>
              <span className="value">₹{monthlyInv.toLocaleString()}</span>
            </div>
            <input type="range" min="500" max="100000" step="500" value={monthlyInv} onChange={(e) => setMonthlyInv(Number(e.target.value))} />
          </div>

          <div className="input-group">
            <div className="label-row">
              <label>Expected return rate (p.a)</label>
              <span className="value">{rate}%</span>
            </div>
            <input type="range" min="1" max="30" step="0.5" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </div>

          <div className="input-group">
            <div className="label-row">
              <label>Time period</label>
              <span className="value">{years} Yr</span>
            </div>
            <input type="range" min="1" max="40" step="1" value={years} onChange={(e) => setYears(Number(e.target.value))} />
          </div>
        </div>

        <div className="results">
          <div className="result-item">
            <span className="res-label">Invested amount</span>
            <span className="res-value">₹{Math.round(investedAmount).toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span className="res-label">Est. returns</span>
            <span className="res-value success">₹{Math.round(estReturns).toLocaleString()}</span>
          </div>
          <div className="result-item total">
            <span className="res-label">Total value</span>
            <span className="res-value">₹{Math.round(totalValue).toLocaleString()}</span>
          </div>
          <button className="invest-btn">Invest Now</button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .calculator-box {
          background: white;
          border-radius: 16px;
          padding: 32px;
          border: 1px solid var(--border-color);
          margin-top: 32px;
        }
        .calculator-box h2 { font-size: 24px; margin-bottom: 32px; }
        .calc-content { display: grid; grid-template-columns: 1.2fr 1fr; gap: 60px; }
        .input-group { margin-bottom: 32px; }
        .label-row { display: flex; justify-content: space-between; margin-bottom: 12px; }
        .label-row label { font-size: 14px; color: var(--text-muted); font-weight: 500; }
        .label-row .value { background: rgba(0, 208, 156, 0.1); color: var(--primary-green); padding: 4px 12px; border-radius: 6px; font-weight: 600; }
        input[type="range"] { width: 100%; accent-color: var(--primary-green); cursor: pointer; }
        .results { display: flex; flex-direction: column; gap: 20px; background: var(--bg-gray); padding: 24px; border-radius: 12px; }
        .result-item { display: flex; justify-content: space-between; align-items: center; }
        .res-label { font-size: 14px; color: var(--text-muted); }
        .res-value { font-size: 16px; font-weight: 600; }
        .res-value.success { color: var(--primary-green); }
        .result-item.total { margin-top: 12px; padding-top: 12px; border-top: 1px dashed var(--border-color); }
        .total .res-value { font-size: 20px; color: var(--text-dark); }
        .invest-btn { background: var(--primary-green); color: white; padding: 14px; border-radius: 8px; font-weight: 700; font-size: 16px; margin-top: 12px; }
        @media (max-width: 768px) { .calc-content { grid-template-columns: 1fr; } }
      `}} />
    </motion.div>
  );
};

export default SIPCalculator;
