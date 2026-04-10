import React from 'react';
import Navbar from './components/Navbar';
import MarketIndices from './components/MarketIndices';
import PerformanceChart from './components/PerformanceChart';
import StockCard from './components/StockCard';
import MutualFundCard from './components/MutualFundCard';
import SIPCalculator from './components/SIPCalculator';
import Investments from './components/Investments';
import { ChevronRight, ArrowRight, PieChart, Calculator, TrendingUp, Globe, Coins, Landmark, ShieldCheck, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [mainTab, setMainTab] = React.useState<'explore' | 'investments'>('explore');
  const [activeTab, setActiveTab] = React.useState<'stocks' | 'mf'>('stocks');
  const [showSIPCalc, setShowSIPCalc] = React.useState(false);

  return (
    <div className="app">
      <Navbar activeMainTab={mainTab} onNavChange={setMainTab} />
      
      {mainTab === 'explore' ? (
        <>
          <div className="tab-navigation container">
        <button 
          className={`tab-btn ${activeTab === 'stocks' ? 'active' : ''}`}
          onClick={() => { setActiveTab('stocks'); setShowSIPCalc(false); }}
        >
          Stocks
        </button>
        <button 
          className={`tab-btn ${activeTab === 'mf' ? 'active' : ''}`}
          onClick={() => { setActiveTab('mf'); setShowSIPCalc(false); }}
        >
          Mutual Funds
        </button>
      </div>

      <main className="container">
        <div className="product-categories">
          <div className="cat-item active"><TrendingUp size={24} /> <span>Stocks</span></div>
          <div className="cat-item"><PieChart size={24} /> <span>Mutual Funds</span></div>
          <div className="cat-item"><Globe size={24} /> <span>US Stocks</span></div>
          <div className="cat-item"><Coins size={24} /> <span>Gold</span></div>
          <div className="cat-item"><Landmark size={24} /> <span>FDs</span></div>
        </div>

        {activeTab === 'stocks' ? (
          <>
            <MarketIndices />
            
            <div className="main-content">
              <div className="left-column">
                <PerformanceChart />
            {/* Stocks in News */}
            <section className="section">
              <div className="section-title">
                <h2>Stocks in News</h2>
                <a href="#" className="see-all">See all <ChevronRight size={16} /></a>
              </div>
              <div className="stocks-grid">
                <StockCard name="Reliance Industries" price="2,984.50" change="45.30" percent="1.54" isPositive={true} />
                <StockCard name="TATA Motors" price="1,024.10" change="10.20" percent="1.01" isPositive={true} />
                <StockCard name="HDFC Bank" price="1,542.00" change="-5.40" percent="0.35" isPositive={false} />
                <StockCard name="Zomato" price="192.45" change="8.15" percent="4.42" isPositive={true} />
              </div>
            </section>

            {/* Top Gainers */}
            <section className="section">
              <div className="section-title">
                <h2>Top Gainers</h2>
                <div className="pills">
                  <span className="pill active">Large Cap</span>
                  <span className="pill">Mid Cap</span>
                  <span className="pill">Small Cap</span>
                </div>
              </div>
              <div className="stocks-grid">
                <StockCard name="Voda Idea" price="13.45" change="1.20" percent="9.80" isPositive={true} />
                <StockCard name="YES Bank" price="24.15" change="1.10" percent="4.77" isPositive={true} />
                <StockCard name="Suzlon Energy" price="42.30" change="2.00" percent="4.96" isPositive={true} />
                <StockCard name="IRFC" price="145.20" change="7.30" percent="5.29" isPositive={true} />
              </div>
            </section>

            {/* IPO Section */}
            <section className="section ipo-section">
              <div className="section-header">
                <h2>IPOs</h2>
                <a href="#" className="see-all">See all <ChevronRight size={16} /></a>
              </div>
              <div className="ipo-card">
                <div className="ipo-info">
                  <h3>Bharti Hexacom</h3>
                  <p>Open until 12 Apr</p>
                </div>
                <button className="apply-btn">Apply Now</button>
              </div>
            </section>
          </div>

          <aside className="right-column">
            <div className="sidebar-card">
              <h3>My Investments</h3>
              <div className="investment-summary">
                <div className="label">Current Value</div>
                <div className="value">₹0.00</div>
                <div className="label">Total Returns</div>
                <div className="value success">₹0.00 (0%)</div>
              </div>
              <button className="primary-btn full-width">View Dashboard <ArrowRight size={16} /></button>
            </div>

            <div className="sidebar-card promo">
              <h3>Refer & Earn</h3>
              <p>Invite your friends to Groww and earn rewards.</p>
              <button className="secondary-btn full-width">Invite Friends</button>
            </div>
              </aside>
            </div>
          </>
        ) : (
          <div className="mf-view">
            <section className="section">
              <div className="section-header">
                <h2>Popular Funds</h2>
                <div className="pills">
                  <span className="pill active">High Return</span>
                  <span className="pill">Tax Saving</span>
                  <span className="pill">Debt</span>
                </div>
              </div>
              <div className="mf-grid">
                <MutualFundCard name="Quant Small Cap Fund" category="Equity: Small Cap" returns="58.21" rating={4} logoColor="#4A90E2" />
                <MutualFundCard name="ICICI Prudential Bluechip" category="Equity: Large Cap" returns="22.15" rating={5} logoColor="#E67E22" />
                <MutualFundCard name="Parag Parikh Flexi Cap" category="Equity: Flexi Cap" returns="28.42" rating={5} logoColor="#34495E" />
                <MutualFundCard name="Tata Digital India Fund" category="Equity: Sectoral" returns="35.12" rating={3} logoColor="#1ABC9C" />
              </div>
            </section>

            {showSIPCalc ? (
              <SIPCalculator />
            ) : (
              <section className="section">
                <div className="tools-grid">
                  <div className="tool-card accent-green" onClick={() => setShowSIPCalc(true)}>
                    <Calculator size={32} />
                    <div>
                      <h4>SIP Calculator</h4>
                      <p>Calculate your investment returns</p>
                    </div>
                  </div>
                  <div className="tool-card accent-blue">
                    <PieChart size={32} />
                    <div>
                      <h4>Order History</h4>
                      <p>Track your fund orders</p>
                    </div>
                  </div>
                </div>
              </section>
            )}
            {/* Trust Section */}
            <section className="section trust-section">
              <div className="trust-card">
                <ShieldCheck size={40} className="trust-icon" />
                <div className="trust-info">
                  <h3>Trust is our priority</h3>
                  <p>100% Secure | SEBI Registered | 256-bit Encryption</p>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </>
  ) : (
    <main className="container">
      <Investments />
    </main>
  )}

      <style dangerouslySetInnerHTML={{ __html: `
        .app {
          min-height: 100vh;
        }
        .main-content {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 40px;
          margin-top: 20px;
        }
        .section {
          margin-bottom: 40px;
        }
        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .section-header h2 {
          font-size: 20px;
          font-weight: 600;
          color: var(--text-dark);
        }
        .see-all {
          display: flex;
          align-items: center;
          color: var(--primary-green);
          font-weight: 600;
          font-size: 14px;
        }
        .stocks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }
        .pills {
          display: flex;
          gap: 12px;
        }
        .pill {
          padding: 6px 16px;
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }
        .pill.active {
          background: var(--primary-green);
          color: white;
          border-color: var(--primary-green);
        }
        .ipo-card {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ipo-info h3 {
          font-size: 18px;
          margin-bottom: 4px;
        }
        .ipo-info p {
          color: var(--text-muted);
          font-size: 14px;
        }
        .apply-btn {
          background: var(--primary-green);
          color: white;
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 600;
        }
        .sidebar-card {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
        }
        .sidebar-card h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .investment-summary {
          margin-bottom: 24px;
        }
        .label {
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .value {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
        }
        .value.success {
          color: var(--success-green);
        }
        .primary-btn {
          background: var(--primary-green);
          color: white;
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .secondary-btn {
          background: transparent;
          border: 1px solid var(--primary-green);
          color: var(--primary-green);
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
        }
        .full-width {
          width: 100%;
        }
        .promo {
          background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
          border: none;
        }
        .promo p {
          font-size: 14px;
          color: var(--text-main);
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .trust-section { margin-top: 40px; }
        .trust-card {
          background: #F0FDF4;
          border-radius: 20px;
          padding: 32px;
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .trust-icon { color: var(--primary-green); }
        .trust-info h3 { font-size: 18px; font-weight: 700; margin-bottom: 4px; }
        .trust-info p { font-size: 14px; color: var(--text-secondary); }

        @media (max-width: 992px) {
          .main-content {
            grid-template-columns: 1fr;
          }
          .right-column {
            display: none;
          }
        }

        /* Mutual Funds Styles */
        .tab-navigation {
          display: flex;
          gap: 32px;
          margin-top: 12px;
          border-bottom: 1px solid var(--border-color);
        }
        .tab-btn {
          background: transparent;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-muted);
          padding: 12px 4px;
          position: relative;
        }
        .tab-btn.active {
          color: var(--primary-green);
        }
        .tab-btn.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--primary-green);
          border-radius: 3px 3px 0 0;
        }
        .mf-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 24px;
        }
        .tools-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .tool-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 20px;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .tool-card:hover { transform: translateY(-3px); }
        .tool-card h4 { font-size: 16px; margin-bottom: 4px; }
        .tool-card p { font-size: 13px; color: var(--text-muted); }
        .accent-green { border-left: 4px solid var(--primary-green); }
        .accent-blue { border-left: 4px solid #4A90E2; }

        /* Product Categories */
        .product-categories {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin: 32px 0;
          padding: 24px;
          background: white;
          border-radius: 16px;
          border: 1px solid var(--border-color);
        }
        .cat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 500;
          font-size: 14px;
          transition: all 0.2s;
        }
        .cat-item:hover, .cat-item.active {
          color: var(--primary-green);
        }
        .cat-item svg {
          padding: 12px;
          background: var(--bg-gray);
          border-radius: 12px;
          width: 48px;
          height: 48px;
        }
        .cat-item.active svg {
          background: rgba(0, 208, 156, 0.1);
          color: var(--primary-green);
        }

        /* Secondary Grid */
        .secondary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .product-box {
          background: white;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 32px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .product-box:hover { transform: translateY(-4px); }
        .product-box h3 { font-size: 20px; margin-bottom: 8px; }
        .product-box p { font-size: 14px; color: var(--text-muted); }
        .box-icon { color: var(--primary-green); opacity: 0.8; }
        .gold { border-bottom: 4px solid #FFD700; }
        .us-stocks { border-bottom: 4px solid #4A90E2; }
      `}} />

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">G</div>
              <span className="logo-text">Groww</span>
            </div>
            <p>Investing for everyone.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Products</h4>
              <a href="#">Stocks</a>
              <a href="#">Mutual Funds</a>
              <a href="#">US Stocks</a>
            </div>
            <div className="link-group">
              <h4>Groww</h4>
              <a href="#">About Us</a>
              <a href="#">Pricing</a>
              <a href="#">Blog</a>
            </div>
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          .footer {
            background: white;
            border-top: 1px solid var(--border-color);
            padding: 60px 0;
            margin-top: 60px;
          }
          .footer-content {
            display: flex;
            justify-content: space-between;
          }
          .footer-brand p {
            margin-top: 12px;
            color: var(--text-muted);
            font-size: 14px;
          }
          .footer-links {
            display: flex;
            gap: 80px;
          }
          .link-group h4 {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 20px;
            color: var(--text-dark);
          }
          .link-group a {
            display: block;
            font-size: 14px;
            color: var(--text-muted);
            margin-bottom: 12px;
            transition: color 0.2s;
          }
          .link-group a:hover {
            color: var(--primary-green);
          }
        `}} />
      </footer>
    </div>
  );
};

export default App;
