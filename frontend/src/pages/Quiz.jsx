import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import QuizQuestion from '../components/QuizQuestion';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateQuiz, submitQuiz } from '../services/api';
import '../../styles/quiz.css';

const Quiz = () => {
  const { materialId, quiz, setQuiz, quizResults, setQuizResults, loading, setLoading, setError } = useAppContext();
  const [step, setStep] = useState(1);
  const [numQuestions, setNumQuestions] = useState(10);
  const [questionType, setQuestionType] = useState('mcq');
  const [answers, setAnswers] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenerate = async () => {
    if (!materialId) {
      setError('Please upload material first');
      return;
    }

    setIsGenerating(true);
    setLoading(true);
    setError(null);

    try {
      const response = await generateQuiz(materialId, numQuestions);
      
      if (response.success) {
        setQuiz(response.quiz);
        setStep(2);
        setAnswers({});
      } else {
        setError(response.error || 'Failed to generate quiz');
      }
    } catch (error) {
      setError(error.error || 'Failed to generate quiz');
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };

  const handleAnswer = (questionIndex, answer) => {
    setAnswers({
      ...answers,
      [questionIndex]: answer,
    });
  };

  const handleSubmit = async () => {
    const allAnswered = quiz.questions.every((_, index) => answers[index] !== undefined);
    if (!allAnswered) {
      setError('Please answer all questions before submitting');
      return;
    }

    setIsSubmitting(true);
    setLoading(true);
    setError(null);

    try {
      const formattedAnswers = Object.entries(answers).map(([index, selected]) => ({
        question_index: parseInt(index),
        selected_option: selected,
      }));

      const response = await submitQuiz(quiz.id, formattedAnswers);
      
      if (response.success) {
        setQuizResults(response);
        setStep(3);
      } else {
        setError(response.error || 'Failed to submit quiz');
      }
    } catch (error) {
      setError(error.error || 'Failed to submit quiz');
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    setQuiz(null);
    setQuizResults(null);
    setStep(1);
  };

  if (!materialId) {
    return (
      <div className="quiz-page">
        <div className="empty-state">
          <div className="empty-icon">📝</div>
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
    <div className="quiz-page">
      <div className="quiz-header">
        <h2>Quiz Generator</h2>
        <p>Test your knowledge with AI-generated quizzes</p>
      </div>

      {step === 1 && (
        <div className="quiz-setup">
          <div className="setup-card">
            <h3>Quiz Settings</h3>
            
            <div className="setup-group">
              <label>Question Type</label>
              <div className="type-options">
                <button
                  className={`type-btn ${questionType === 'mcq' ? 'active' : ''}`}
                  onClick={() => setQuestionType('mcq')}
                >
                  Multiple Choice
                </button>
                <button
                  className={`type-btn ${questionType === 'truefalse' ? 'active' : ''}`}
                  onClick={() => setQuestionType('truefalse')}
                >
                  True/False
                </button>
                <button
                  className={`type-btn ${questionType === 'shortanswer' ? 'active' : ''}`}
                  onClick={() => setQuestionType('shortanswer')}
                >
                  Short Answer
                </button>
              </div>
            </div>

            <div className="setup-group">
              <label>Number of Questions</label>
              <input
                type="number"
                min="5"
                max="30"
                value={numQuestions}
                onChange={(e) => setNumQuestions(Math.min(30, Math.max(5, parseInt(e.target.value) || 10)))}
              />
            </div>

            <button className="generate-quiz-btn" onClick={handleGenerate} disabled={isGenerating}>
              {isGenerating ? 'Generating...' : 'Generate Quiz'}
            </button>
          </div>
        </div>
      )}

      {isGenerating && (
        <LoadingSpinner
          message="Generating quiz questions..."
          subMessage="This may take 15-30 seconds"
        />
      )}

      {step === 2 && quiz && (
        <div className="quiz-taking">
          <div className="quiz-progress">
            <span>Question {Object.keys(answers).length} / {quiz.questions.length}</span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(Object.keys(answers).length / quiz.questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="questions-container">
            {quiz.questions.map((question, index) => (
              <QuizQuestion
                key={index}
                question={question}
                index={index}
                selected={answers[index]}
                onSelect={(answer) => handleAnswer(index, answer)}
                type={questionType}
              />
            ))}
          </div>

          <div className="quiz-actions">
            <button className="submit-quiz-btn" onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
            <button className="regenerate-quiz-btn" onClick={handleRegenerate}>
              Regenerate
            </button>
          </div>
        </div>
      )}

      {step === 3 && quizResults && (
        <div className="quiz-results">
          <div className="results-card">
            <div className="score-circle">
              <div className="score-number">{Math.round(quizResults.percentage)}%</div>
              <div className="score-label">Score</div>
            </div>
            <div className="results-stats">
              <div className="stat-item correct">
                <span className="stat-value">{quizResults.score}</span>
                <span className="stat-label">Correct</span>
              </div>
              <div className="stat-item wrong">
                <span className="stat-value">{quizResults.total_questions - quizResults.score}</span>
                <span className="stat-label">Wrong</span>
              </div>
            </div>
          </div>

          <div className="feedback-section">
            <h3>Review Answers</h3>
            {quizResults.feedback.map((feedback, index) => (
              <div key={index} className={`feedback-item ${feedback.is_correct ? 'correct' : 'wrong'}`}>
                <div className="feedback-header">
                  <span className="question-number">Q{index + 1}</span>
                  <span className={`feedback-status ${feedback.is_correct ? 'correct' : 'wrong'}`}>
                    {feedback.is_correct ? '✅ Correct' : '❌ Incorrect'}
                  </span>
                </div>
                <div className="feedback-details">
                  <p><strong>Your answer:</strong> {feedback.selected}</p>
                  <p><strong>Correct answer:</strong> {feedback.correct}</p>
                  <p className="explanation">{feedback.explanation}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="retake-quiz-btn" onClick={handleRegenerate}>
            Take Another Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;