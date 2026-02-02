import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { tradingData } from '../data/cryptoData';
import '../styles/TradingChart.css';

const TradingChart = () => {
  return (
    <div className="trading-chart">
      <div className="chart-header">
        <h3>Bitcoin / USD</h3>
        <div className="chart-controls">
          <button>1H</button>
          <button>1D</button>
          <button className="active">1W</button>
          <button>1M</button>
          <button>1Y</button>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={tradingData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#10B981" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TradingChart;
