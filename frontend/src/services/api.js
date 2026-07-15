import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
});

// ... rest of the API functions remain the same

export const uploadMaterial = async (formData) => {
  const response = await api.post('/api/upload-material', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const generateSummary = async (materialId) => {
  const response = await api.post('/api/generate-summary', { material_id: materialId });
  return response.data;
};

export const generateFlashcards = async (materialId, numCards = 10) => {
  const response = await api.post('/api/generate-flashcards', {
    material_id: materialId,
    num_cards: numCards,
  });
  return response.data;
};

export const generateQuiz = async (materialId, numQuestions = 10) => {
  const response = await api.post('/api/generate-quiz', {
    material_id: materialId,
    num_questions: numQuestions,
  });
  return response.data;
};

export const submitQuiz = async (quizId, answers) => {
  const response = await api.post('/api/submit-quiz', {
    quiz_id: quizId,
    answers,
  });
  return response.data;
};

export const generateSchedule = async (materialId, studyHours = 2) => {
  const response = await api.post('/api/get-schedule', {
    material_id: materialId,
    study_hours: studyHours,
  });
  return response.data;
};

export const getProgress = async () => {
  const response = await api.get('/api/get-progress');
  return response.data;
};

export const healthCheck = async () => {
  const response = await api.get('/api/health');
  return response.data;
};

export default api;