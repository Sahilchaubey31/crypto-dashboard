import React from 'react';
import '../styles/HeroSection.css';

const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h2 className="hero-title">Buy & Sell 100+ Coins Instantly</h2>
        <p className="hero-subtitle">Trade Bitcoin, Ethereum, and more with ease</p>
        <button className="hero-button">Buy now</button>
      </div>
      <div className="hero-image">
        <img src="https://via.placeholder.com/300x300" alt="Crypto" />
      </div>
    </div>
  );
};

export default HeroSection;
