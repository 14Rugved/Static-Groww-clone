import React from 'react';
import { motion } from 'framer-motion';

interface StockCardProps {
  name: string;
  price: string;
  change: string;
  percent: string;
  isPositive: boolean;
  logoUrl?: string;
}

const StockCard: React.FC<StockCardProps> = ({ name, price, change, percent, isPositive, logoUrl }) => {
  return (
    <motion.div 
      className="stock-card"
      whileHover={{ y: -5, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="stock-header">
        <div className="stock-logo-placeholder">
          {logoUrl ? <img src={logoUrl} alt={name} /> : name.charAt(0)}
        </div>
        <div className="stock-info">
          <div className="stock-name">{name}</div>
        </div>
      </div>
      <div className="stock-price-section">
        <div className="stock-price">₹{price}</div>
        <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '+' : ''}{change} ({percent}%)
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .stock-card {
          background: white;
          border: 1px solid var(--border-light);
          border-radius: 16px;
          padding: 24px;
          min-width: 180px;
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          transition: all 0.3s var(--ease-standard);
        }
        .stock-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }
        .stock-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }
        .stock-logo-placeholder {
          width: 44px;
          height: 44px;
          background: var(--bg-secondary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--text-secondary);
          overflow: hidden;
          font-size: 18px;
        }
        .stock-logo-placeholder img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .stock-name {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-main);
          letter-spacing: -0.01em;
        }
        .stock-price {
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 6px;
          color: var(--text-main);
        }
        .stock-change {
          font-size: 13px;
          font-weight: 500;
        }
        .stock-change.positive { color: var(--success); }
        .stock-change.negative { color: var(--error); }
      `}} />
    </motion.div>
  );
};

export default StockCard;
