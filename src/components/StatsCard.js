import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import '../styles/StatsCard.css';

const StatsCard = ({ amount, label, change, trend, chartColor, chartData }) => {
  return (
    <div className="stats-card">
      <div className="stats-info">
        <h3 className="stats-amount">{amount}</h3>
        <p className="stats-label">{label}</p>
        <span className={`stats-change ${trend}`}>{change}</span>
      </div>
      <div className="stats-chart">
        <ResponsiveContainer width="100%" height={60}>
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="value" stroke={chartColor} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsCard;
