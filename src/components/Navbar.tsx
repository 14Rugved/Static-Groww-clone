import React, { useState } from 'react';
import { Search, Bell, Wallet, User, X, TrendingUp, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  activeMainTab: 'explore' | 'investments';
  onNavChange: (tab: 'explore' | 'investments') => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeMainTab, onNavChange }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <div className="navbar-left">
          <div className="logo">
            <div className="logo-icon">G</div>
            <span className="logo-text">Groww</span>
          </div>
          <div className="nav-links">
            <a 
              href="#" 
              className={`nav-link ${activeMainTab === 'explore' ? 'active' : ''}`}
              onClick={() => onNavChange('explore')}
            >
              Explore
            </a>
            <a 
              href="#" 
              className={`nav-link ${activeMainTab === 'investments' ? 'active' : ''}`}
              onClick={() => onNavChange('investments')}
            >
              Investments
            </a>
          </div>
        </div>

        <div className="navbar-center">
          <div className="search-bar" onClick={() => setIsSearchOpen(true)}>
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="What are you looking for today?" readOnly />
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <div className="search-modal-overlay">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="search-modal"
              >
                <div className="search-modal-header">
                  <Search size={22} className="search-icon" />
                  <input type="text" placeholder="Search Stocks, Mutual Funds..." autoFocus />
                  <button onClick={(e) => { e.stopPropagation(); setIsSearchOpen(false); }}>
                    <X size={22} />
                  </button>
                </div>

                <div className="search-modal-content">
                  <div className="search-section">
                    <h4><History size={16} /> Recent Searches</h4>
                    <div className="search-items">
                      <div className="search-item">Zomato</div>
                      <div className="search-item">Nifty 50</div>
                    </div>
                  </div>

                  <div className="search-section">
                    <h4><TrendingUp size={16} /> Trending Stocks</h4>
                    <div className="search-items">
                      <div className="search-item">Reliance</div>
                      <div className="search-item">Tata Motors</div>
                      <div className="search-item">HDFC Bank</div>
                      <div className="search-item">Suzlon</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="navbar-right">
          <button className="nav-icon-btn">
            <Bell size={20} />
          </button>
          <button className="nav-icon-btn">
            <Wallet size={20} />
          </button>
          <button className="nav-icon-btn">
            <User size={20} />
          </button>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .navbar {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-light);
          height: 72px;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .navbar-left {
          display: flex;
          align-items: center;
          gap: 48px;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .logo-icon {
          background: linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-deep) 100%);
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 20px;
          box-shadow: 0 4px 10px rgba(0, 208, 156, 0.3);
        }
        .logo-text {
          font-size: 24px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--text-main);
        }
        .nav-links {
          display: flex;
          gap: 32px;
        }
        .nav-link {
          font-weight: 600;
          font-size: 15px;
          color: var(--text-secondary);
          transition: all 0.2s var(--ease-standard);
        }
        .nav-link:hover, .nav-link.active {
          color: var(--primary-green);
        }
        .navbar-center {
          flex: 1;
          max-width: 500px;
          margin: 0 48px;
        }
        .search-bar {
          background: var(--bg-secondary);
          border: 1px solid transparent;
          border-radius: 12px;
          display: flex;
          align-items: center;
          padding: 10px 18px;
          transition: all 0.2s var(--ease-standard);
          cursor: pointer;
        }
        .search-bar:hover {
          background: white;
          border-color: var(--border-default);
          box-shadow: var(--shadow-sm);
        }
        .search-bar input {
          background: transparent;
          border: none;
          outline: none;
          width: 100%;
          margin-left: 14px;
          font-size: 15px;
          font-weight: 400;
          color: var(--text-main);
        }
        .search-icon {
          color: var(--text-secondary);
        }
        .navbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nav-icon-btn {
          background: transparent;
          color: var(--text-main);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s var(--ease-standard);
        }
        .nav-icon-btn:hover {
          background: var(--bg-secondary);
          color: var(--primary-green);
        }

        /* Search Modal Styles */
        .search-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(4px);
          display: flex;
          justify-content: center;
          padding-top: 50px;
          z-index: 2000;
        }
        .search-modal {
          background: white;
          width: 100%;
          max-width: 650px;
          height: fit-content;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
          overflow: hidden;
        }
        .search-modal-header {
          display: flex;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid var(--border-color);
          gap: 16px;
        }
        .search-modal-header input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 18px;
          color: var(--text-dark);
        }
        .search-modal-content {
          padding: 24px;
        }
        .search-section {
          margin-bottom: 32px;
        }
        .search-section h4 {
          font-size: 13px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .search-items {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .search-item {
          padding: 8px 16px;
          background: var(--bg-gray);
          border-radius: 20px;
          font-size: 14px;
          color: var(--text-dark);
          cursor: pointer;
          transition: all 0.2s;
        }
        .search-item:hover {
          background: var(--primary-green);
          color: white;
        }
      `}} />
    </nav>
  );
};

export default Navbar;
