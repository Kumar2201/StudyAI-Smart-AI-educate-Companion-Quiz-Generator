import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [materialId, setMaterialId] = useState(null);
  const [materialText, setMaterialText] = useState('');
  const [summary, setSummary] = useState(null);
  const [flashcards, setFlashcards] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);
  const [progress, setProgress] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [weakTopics, setWeakTopics] = useState([]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const value = {
    materialId,
    setMaterialId,
    materialText,
    setMaterialText,
    summary,
    setSummary,
    flashcards,
    setFlashcards,
    quiz,
    setQuiz,
    quizResults,
    setQuizResults,
    progress,
    setProgress,
    schedule,
    setSchedule,
    loading,
    setLoading,
    error,
    setError,
    sidebarOpen,
    toggleSidebar,
    weakTopics,
    setWeakTopics,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
