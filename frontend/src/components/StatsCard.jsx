import React from 'react';
import '../../styles/stats.css';

const StatsCard = ({ icon: Icon, title, value, subtitle, color, trend }) => {
  return (
    <div className="stats-card">
      <div className="stats-icon" style={{ background: color }}>
        <Icon size={24} />
      </div>
      <div className="stats-content">
        <span className="stats-title">{title}</span>
        <h3 className="stats-value">{value}</h3>
        {subtitle && <span className="stats-subtitle">{subtitle}</span>}
        {trend && (
          <span className={`stats-trend ${trend > 0 ? 'positive' : 'negative'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;