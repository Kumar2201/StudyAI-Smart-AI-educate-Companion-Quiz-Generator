import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../../styles/cards.css';

const FeatureCard = ({ icon: Icon, title, description, onClick, color }) => {
  return (
    <div className="feature-card" onClick={onClick}>
      <div className="feature-icon" style={{ background: color }}>
        <Icon size={28} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      <div className="feature-arrow">
        <ArrowRight size={20} />
      </div>
    </div>
  );
};

export default FeatureCard;