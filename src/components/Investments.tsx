import React from 'react';
import { motion } from 'framer-motion';
// No icons needed here currently

interface Holding {
  name: string;
  qty: number;
  avgPrice: number;
  marketPrice: number;
  pnl: number;
  pnlPercent: number;
}

const holdings: Holding[] = [
  { name: 'Bosch', qty: 1, avgPrice: 30000, marketPrice: 28800.00, pnl: -1200.00, pnlPercent: -4.00 },
  { name: 'Asian Paints', qty: 4, avgPrice: 3000, marketPrice: 2863.50, pnl: -136.50, pnlPercent: -4.55 },
  { name: 'KEI Industries', qty: 3, avgPrice: 4000, marketPrice: 4800.00, pnl: 800.00, pnlPercent: 20.00 },
  { name: 'Tata Motors', qty: 12, avgPrice: 1000, marketPrice: 1100.00, pnl: 100.00, pnlPercent: 10.00 },
  { name: 'Bajaj Finserv', qty: 8, avgPrice: 1500, marketPrice: 1700.00, pnl: 200.00, pnlPercent: 13.33 },
  { name: 'Tata Steel', qty: 75, avgPrice: 160, marketPrice: 200.00, pnl: 40.00, pnlPercent: 25.00 },
  { name: 'Diamond Power Infra', qty: 10, avgPrice: 1000, marketPrice: 1190.00, pnl: 190.00, pnlPercent: 19.00 },
];

const totalInvested = 100000;
const currentTotal = holdings.reduce((acc, h) => acc + (h.marketPrice * h.qty), 0);
const totalPnL = currentTotal - totalInvested;
const totalPnLPercent = (totalPnL / totalInvested) * 100;

const Investments: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="investments-page"
    >
      <div className="portfolio-summary">
        <div className="summary-item">
          <span className="summary-label">Invested</span>
          <span className="summary-value">₹{totalInvested.toLocaleString()}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Current</span>
          <span className="summary-value">₹{Math.round(currentTotal).toLocaleString()}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Returns</span>
          <span className={`summary-value ${totalPnL >= 0 ? 'text-success' : 'text-error'}`}>
            {totalPnL >= 0 ? '+' : ''}₹{Math.round(totalPnL).toLocaleString()} ({totalPnLPercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <div className="holdings-header">
        <h2>Holdings ({holdings.length})</h2>
      </div>

      <div className="holdings-list">
        <div className="holding-row header">
          <span>Instrument</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Avg. Price</span>
          <span className="text-right">Market Price</span>
          <span className="text-right">Returns</span>
        </div>
        
        {holdings.map((stock, index) => (
          <motion.div 
            key={stock.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="holding-row stock-item"
          >
            <div className="instrument">
              <span className="stock-name">{stock.name}</span>
            </div>
            <span className="text-right qty">{stock.qty}</span>
            <span className="text-right">₹{stock.avgPrice.toLocaleString()}</span>
            <span className="text-right">₹{stock.marketPrice.toLocaleString()}</span>
            <div className="text-right returns">
              <span className={`pnl ${stock.pnl >= 0 ? 'success' : 'error'}`}>
                {stock.pnl >= 0 ? '+' : ''}₹{Math.abs(Math.round(stock.pnl * stock.qty)).toLocaleString()}
              </span>
              <span className={`pnl-percent ${stock.pnl >= 0 ? 'success-bg' : 'error-bg'}`}>
                {stock.pnlPercent}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .investments-page { margin-top: 32px; }
        .portfolio-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: white;
          padding: 32px;
          border-radius: 16px;
          border: 1px solid var(--border-color);
          margin-bottom: 32px;
          gap: 40px;
        }
        .summary-label { display: block; font-size: 14px; color: var(--text-muted); margin-bottom: 8px; }
        .summary-value { font-size: 24px; font-weight: 700; color: var(--text-main); }
        .summary-value.text-success { color: var(--success); }
        .summary-value.text-error { color: var(--error); }

        .holdings-header { margin-bottom: 20px; }
        .holdings-header h2 { font-size: 20px; font-weight: 600; }

        .holdings-list { background: white; border-radius: 16px; border: 1px solid var(--border-color); overflow: hidden; }
        .holding-row { display: grid; grid-template-columns: 2fr 1fr 1.5fr 1.5fr 2fr; padding: 20px 24px; border-bottom: 1px solid var(--bg-gray); align-items: center; }
        .holding-row.header { background: var(--bg-gray); color: var(--text-muted); font-size: 13px; font-weight: 600; padding: 12px 24px; }
        .stock-item:hover { background: var(--bg-gray); cursor: pointer; }
        .stock-name { font-weight: 600; font-size: 15px; }
        .text-right { text-align: right; }
        .qty { font-weight: 500; }
        .returns { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
        .pnl { font-weight: 600; font-size: 15px; }
        .pnl-percent { font-size: 11px; padding: 2px 6px; border-radius: 4px; font-weight: 600; }
        .success-bg { background: rgba(0, 208, 156, 0.1); color: var(--success-green); }
        .error-bg { background: rgba(235, 91, 60, 0.1); color: var(--error-red); }
      `}} />
    </motion.div>
  );
};

export default Investments;
