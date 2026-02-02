import React from 'react';
import '../styles/RightPanel.css';

const RightPanel = () => {
  return (
    <div className="right-panel">
      <div className="panel-header">
        <button className="tab-button active">BUY</button>
        <button className="tab-button">SELL</button>
      </div>
      <div className="trade-form">
        <div className="form-group">
          <label>Amount</label>
          <input type="text" placeholder="0.00" />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="text" placeholder="Market Price" />
        </div>
        <div className="percentage-buttons">
          <button>25%</button>
          <button>50%</button>
          <button>75%</button>
          <button>100%</button>
        </div>
        <button className="buy-button">BUY BTC</button>
      </div>
      <div className="balance-info">
        <div className="balance-item">
          <span>Available Balance</span>
          <span className="balance-value">$2,478.90</span>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
