import React from 'react';
// No icons needed here currently

interface IndexProps {
  name: string;
  value: string;
  change: string;
  percent: string;
  isPositive: boolean;
}

const IndexCard: React.FC<IndexProps> = ({ name, value, change, percent, isPositive }) => (
  <div className="index-card">
    <div className="index-name">{name}</div>
    <div className="index-info">
      <span className="index-value">{value}</span>
      <span className={`index-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? '+' : ''}{change} ({percent}%)
      </span>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      .index-card {
        background: white;
        border: 1px solid var(--border-color);
        border-radius: 12px;
        padding: 16px;
        min-width: 200px;
        flex: 1;
        transition: transform 0.2s, box-shadow 0.2s;
        cursor: pointer;
      }
      .index-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      }
      .index-name {
        font-size: 14px;
        color: var(--text-muted);
        margin-bottom: 8px;
        font-weight: 500;
      }
      .index-value {
        font-size: 18px;
        font-weight: 600;
        margin-right: 8px;
      }
      .index-change {
        font-size: 14px;
        font-weight: 500;
      }
      .index-change.positive { color: var(--success-green); }
      .index-change.negative { color: var(--error-red); }
    `}} />
  </div>
);

const MarketIndices: React.FC = () => {
  return (
    <div className="market-indices">
      <IndexCard name="NIFTY 50" value="22,453.30" change="162.70" percent="0.73" isPositive={true} />
      <IndexCard name="SENSEX" value="74,248.22" change="576.50" percent="0.78" isPositive={true} />
      <IndexCard name="BANK NIFTY" value="48,154.50" change="-42.10" percent="0.09" isPositive={false} />
      <IndexCard name="FINNIFTY" value="21,345.15" change="12.30" percent="0.06" isPositive={true} />
      
      <style dangerouslySetInnerHTML={{ __html: `
        .market-indices {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          padding: 24px 0;
          scrollbar-width: none;
        }
        .market-indices::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
};

export default MarketIndices;
