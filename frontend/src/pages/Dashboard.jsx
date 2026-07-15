import React, { useEffect, useState } from 'react';
import {
  TrendingUp,
  BookOpen,
  Award,
  Target,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import StatsCard from '../components/StatsCard';
import { LineChart, BarChart, DoughnutChart } from '../components/Charts';
import { getProgress } from '../services/api';
import '../../styles/dashboard.css';

const Dashboard = () => {
  const { progress, setProgress, weakTopics } = useAppContext();
  const [quizHistory, setQuizHistory] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProgress();
        setProgress(data);
        if (data.statistics) {
          // Mock quiz history - in production, this would come from your backend
          setQuizHistory([
            { date: '2024-01-15', score: 85, topic: 'Mathematics' },
            { date: '2024-01-12', score: 70, topic: 'Science' },
            { date: '2024-01-10', score: 90, topic: 'History' },
            { date: '2024-01-08', score: 65, topic: 'English' },
            { date: '2024-01-05', score: 80, topic: 'Art' },
          ]);
        }
      } catch (error) {
        console.error('Error fetching progress:', error);
      }
    };

    fetchData();
  }, []);

  const stats = {
    averageScore: progress?.statistics?.average_score || 0,
    materials: progress?.statistics?.total_materials || 0,
    completed: progress?.statistics?.completed || 0,
    weakTopics: weakTopics.length || 0,
  };

  const chartData = {
    labels: quizHistory.map(q => q.date),
    values: quizHistory.map(q => q.score),
  };

  const subjectData = {
    labels: ['Mathematics', 'Science', 'History', 'English', 'Art'],
    values: [85, 70, 90, 75, 80],
  };

  const doughnutData = {
    labels: ['Correct', 'Wrong', 'Skipped'],
    values: [65, 25, 10],
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h2>Dashboard</h2>
        <p>Track your learning progress and performance</p>
      </header>

      <div className="stats-grid">
        <StatsCard
          icon={TrendingUp}
          title="Average Score"
          value={`${Math.round(stats.averageScore)}%`}
          color="linear-gradient(135deg, #3B82F6, #2563EB)"
          trend={5}
        />
        <StatsCard
          icon={BookOpen}
          title="Materials Uploaded"
          value={stats.materials}
          color="linear-gradient(135deg, #22C55E, #16A34A)"
        />
        <StatsCard
          icon={Award}
          title="Quizzes Completed"
          value={stats.completed}
          color="linear-gradient(135deg, #F59E0B, #D97706)"
        />
        <StatsCard
          icon={Target}
          title="Weak Topics"
          value={stats.weakTopics}
          color="linear-gradient(135deg, #EF4444, #DC2626)"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Progress Over Time</h3>
          <LineChart data={chartData} title="Quiz Scores" />
        </div>
        <div className="chart-card">
          <h3>Subject Performance</h3>
          <BarChart data={subjectData} title="Performance by Subject" />
        </div>
        <div className="chart-card">
          <h3>Quiz Breakdown</h3>
          <DoughnutChart data={doughnutData} title="Performance Distribution" />
        </div>
      </div>

      <div className="quiz-history">
        <h3>📊 Quiz History</h3>
        <div className="history-table-container">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Topic</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {quizHistory.map((quiz, index) => (
                <tr key={index}>
                  <td>{quiz.date}</td>
                  <td>{quiz.topic}</td>
                  <td>{quiz.score}%</td>
                  <td>
                    <span className={`status-badge ${quiz.score >= 70 ? 'passed' : 'failed'}`}>
                      {quiz.score >= 70 ? '✅ Passed' : '❌ Needs Work'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {weakTopics.length > 0 && (
        <div className="weak-topics">
          <h3>🎯 Weak Topics to Focus On</h3>
          <div className="weak-topics-grid">
            {weakTopics.map((topic, index) => (
              <div key={index} className="weak-topic-card">
                <span className="topic-name">{topic}</span>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${60 - index * 10}%` }}
                  />
                </div>
                <span className="progress-label">{60 - index * 10}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;