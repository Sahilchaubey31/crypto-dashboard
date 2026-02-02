import React from 'react';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', active: true },
    { icon: '💰', label: 'Crypto', active: false },
    { icon: '📈', label: 'Reports', active: false },
    { icon: '💳', label: 'Cards', active: false },
    { icon: '🔔', label: 'Notices', active: false },
    { icon: '⚙️', label: 'Exchange', active: false },
    { icon: '👤', label: 'Profile', active: false }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Cryptolane</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <div key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="theme-toggle">
          <span className="theme-icon">🌙</span>
          <span className="theme-label">Theme</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
