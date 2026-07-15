import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ScheduleCard from '../components/ScheduleCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateSchedule } from '../services/api';
import '../../styles/schedule.css';

const Schedule = () => {
  const { materialId, schedule, setSchedule, loading, setLoading, setError } = useAppContext();
  const [studyHours, setStudyHours] = useState(2);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!materialId) {
      setError('Please upload material first');
      return;
    }

    setIsGenerating(true);
    setLoading(true);
    setError(null);

    try {
      const response = await generateSchedule(materialId, studyHours);
      
      if (response.success) {
        setSchedule(response.schedule);
      } else {
        setError(response.error || 'Failed to generate schedule');
      }
    } catch (error) {
      setError(error.error || 'Failed to generate schedule');
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };

  if (!materialId) {
    return (
      <div className="schedule-page">
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No Material Uploaded</h3>
          <p>Please upload a document or paste text first</p>
          <button className="upload-btn" onClick={() => window.location.href = '/upload'}>
            Upload Material
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="schedule-page">
      <div className="schedule-header">
        <h2>Study Schedule</h2>
        <p>Get a personalized 7-day study plan for your material</p>
      </div>

      {!schedule && !isGenerating && (
        <div className="schedule-setup">
          <div className="setup-card">
            <h3>Schedule Settings</h3>
            <div className="setup-group">
              <label>Study Hours per Day</label>
              <input
                type="number"
                min="1"
                max="8"
                value={studyHours}
                onChange={(e) => setStudyHours(Math.min(8, Math.max(1, parseInt(e.target.value) || 2)))}
              />
              <span className="hint">Recommended: 2-4 hours</span>
            </div>
            <button className="generate-schedule-btn" onClick={handleGenerate}>
              Generate Study Schedule
            </button>
          </div>
        </div>
      )}

      {isGenerating && (
        <LoadingSpinner
          message="Creating your study schedule..."
          subMessage="This may take 15-30 seconds"
        />
      )}

      {schedule && (
        <div className="schedule-grid">
          <div className="schedule-progress">
            <h3>📊 Progress</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: '0%' }}
              />
            </div>
            <span>0% Complete</span>
          </div>
          <div className="days-grid">
            {schedule.days.map((day, index) => (
              <ScheduleCard key={index} day={day} />
            ))}
          </div>
          <button className="regenerate-schedule-btn" onClick={() => {
            setSchedule(null);
            handleGenerate();
          }}>
            Regenerate Schedule
          </button>
        </div>
      )}
    </div>
  );
};

export default Schedule;