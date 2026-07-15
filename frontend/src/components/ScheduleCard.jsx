import React, { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';
import '../../styles/schedule.css';

const ScheduleCard = ({ day, onToggle }) => {
  const [completed, setCompleted] = useState(false);

  const handleToggle = () => {
    setCompleted(!completed);
    if (onToggle) onToggle(day.day);
  };

  return (
    <div className={`schedule-card ${completed ? 'completed' : ''}`}>
      <div className="schedule-header">
        <div className="schedule-day-info">
          <span className="day-number">Day {day.day}</span>
          <span className="day-name">{day.day_of_week || `Day ${day.day}`}</span>
        </div>
        <button className="complete-toggle" onClick={handleToggle}>
          {completed ? <CheckCircle size={24} color="#22C55E" /> : <Circle size={24} />}
        </button>
      </div>

      <h3 className="schedule-topic">{day.topic}</h3>

      <div className="schedule-activities">
        <h4>📋 Activities</h4>
        <ul>
          {day.activities && day.activities.map((activity, idx) => (
            <li key={idx}>
              <span className="activity-time">{activity.time}</span>
              <span className="activity-desc">{activity.activity}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="schedule-meta">
        <div className="meta-item">
          <span className="meta-label">⏱ Hours</span>
          <span className="meta-value">{day.estimated_hours || 2}h</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">🎯 Goals</span>
          <span className="meta-value">{day.key_goals?.length || 0}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">📚 Materials</span>
          <span className="meta-value">{day.materials_needed?.length || 0}</span>
        </div>
      </div>

      {day.tips && day.tips.length > 0 && (
        <div className="schedule-tips">
          <h4>💡 Study Tips</h4>
          <ul>
            {day.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {day.priority && (
        <span className={`priority-badge ${day.priority.toLowerCase()}`}>
          {day.priority}
        </span>
      )}
    </div>
  );
};

export default ScheduleCard;