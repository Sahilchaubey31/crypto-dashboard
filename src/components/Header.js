import React from 'react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="page-title">Dashboard</h1>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search here..." />
        </div>
        <div className="user-profile">
          <img src="https://via.placeholder.com/40" alt="User" />
        </div>
      </div>
    </header>
  );
};

export default Header;
