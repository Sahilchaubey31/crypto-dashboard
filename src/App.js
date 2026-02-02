import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StatsCard from './components/StatsCard';
import TradingChart from './components/TradingChart';
import OrderBook from './components/OrderBook';
import RightPanel from './components/RightPanel';
import { cryptoStats } from './data/cryptoData';
import './styles/App.css';

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-content">
          <div className="left-section">
            <HeroSection />
            <div className="stats-grid">
              {cryptoStats.map(stat => (
                <StatsCard key={stat.id} {...stat} />
              ))}
            </div>
            <TradingChart />
            <OrderBook />
          </div>
          <div className="right-section">
            <RightPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
