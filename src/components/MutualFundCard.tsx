import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface MFCARDProps {
  name: string;
  category: string;
  returns: string;
  rating: number;
  logoColor: string;
}

const MutualFundCard: React.FC<MFCARDProps> = ({ name, category, returns, rating, logoColor }) => {
  return (
    <motion.div 
      className="mf-card"
      whileHover={{ y: -5, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
    >
      <div className="mf-header">
        <div className="mf-logo" style={{ backgroundColor: logoColor }}>
          {name.charAt(0)}
        </div>
        <div className="mf-meta">
          <div className="mf-name">{name}</div>
          <div className="mf-category">{category}</div>
        </div>
      </div>
      
      <div className="mf-footer">
        <div className="mf-returns-box">
          <div className="returns-label">3Y Returns</div>
          <div className="returns-value success">
            <TrendingUp size={14} /> {returns}%
          </div>
        </div>
        <div className="mf-rating">
          <span className="rating-star">★</span> {rating}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .mf-card {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          cursor: pointer;
        }
        .mf-header {
          display: flex;
          gap: 12px;
        }
        .mf-logo {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 20px;
        }
        .mf-name {
          font-size: 15px;
          font-weight: 600;
          color: var(--text-dark);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .mf-category {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 4px;
        }
        .mf-footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-top: 12px;
          border-top: 1px solid var(--bg-gray);
        }
        .returns-label {
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 2px;
        }
        .returns-value {
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .mf-rating {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-dark);
          background: var(--bg-gray);
          padding: 4px 8px;
          border-radius: 6px;
        }
        .rating-star {
          color: #FFC107;
        }
      `}} />
    </motion.div>
  );
};

export default MutualFundCard;
