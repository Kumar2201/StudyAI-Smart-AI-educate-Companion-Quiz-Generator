import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import '../../styles/charts.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const LineChart = ({ data, title }) => {
  const chartData = {
    labels: data?.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Score',
        data: data?.values || [65, 70, 75, 80, 85, 90],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#F9FAFB',
        },
      },
      title: {
        display: true,
        text: title || 'Progress Over Time',
        color: '#F9FAFB',
        font: {
          family: 'Syne',
          size: 16,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9CA3AF',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9CA3AF',
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div className="chart-container">
      <Line data={chartData} options={options} />
    </div>
  );
};

export const BarChart = ({ data, title }) => {
  const chartData = {
    labels: data?.labels || ['Math', 'Science', 'History', 'English', 'Art'],
    datasets: [
      {
        label: 'Performance',
        data: data?.values || [85, 70, 90, 75, 80],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          '#3B82F6',
          '#8B5CF6',
          '#22C55E',
          '#F59E0B',
          '#EF4444',
        ],
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#F9FAFB',
        },
      },
      title: {
        display: true,
        text: title || 'Subject Performance',
        color: '#F9FAFB',
        font: {
          family: 'Syne',
          size: 16,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9CA3AF',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#9CA3AF',
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div className="chart-container">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export const DoughnutChart = ({ data, title }) => {
  const chartData = {
    labels: data?.labels || ['Correct', 'Wrong', 'Skipped'],
    datasets: [
      {
        data: data?.values || [65, 25, 10],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderColor: [
          '#22C55E',
          '#EF4444',
          '#F59E0B',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#F9FAFB',
          padding: 20,
        },
      },
      title: {
        display: true,
        text: title || 'Quiz Performance',
        color: '#F9FAFB',
        font: {
          family: 'Syne',
          size: 16,
        },
      },
    },
  };

  return (
    <div className="chart-container doughnut">
      <Doughnut data={chartData} options={options} />
    </div>
  );
};