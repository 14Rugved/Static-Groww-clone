import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '09:15', price: 22100 },
  { time: '10:00', price: 22150 },
  { time: '11:00', price: 22120 },
  { time: '12:00', price: 22280 },
  { time: '13:00', price: 22350 },
  { time: '14:00', price: 22420 },
  { time: '15:30', price: 22453 },
];

const PerformanceChart: React.FC = () => {
  return (
    <div className="performance-chart-card">
      <div className="chart-header">
        <div>
          <h3>NIFTY 50</h3>
          <p className="market-status">Live Market</p>
        </div>
        <div className="chart-values">
          <span className="current-price">22,453.30</span>
          <span className="current-change positive">+162.70 (0.73%)</span>
        </div>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D09C" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#00D09C" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#7C7E8C' }}
              minTickGap={30}
            />
            <YAxis 
              hide={true}
              domain={['dataMin - 100', 'dataMax + 100']}
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '8px', 
                border: 'none', 
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                fontSize: '12px'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#00D09C" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .performance-chart-card {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 32px;
        }
        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 24px;
        }
        .chart-header h3 {
          font-size: 18px;
          font-weight: 600;
        }
        .market-status {
          font-size: 12px;
          color: var(--primary-green);
          font-weight: 500;
        }
        .chart-values {
          text-align: right;
        }
        .current-price {
          font-size: 24px;
          font-weight: 700;
          display: block;
        }
        .current-change {
          font-size: 14px;
          font-weight: 500;
        }
        .current-change.positive { color: var(--success-green); }
        .chart-container {
          margin-left: -20px;
        }
      `}} />
    </div>
  );
};

export default PerformanceChart;
