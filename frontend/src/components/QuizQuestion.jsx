import React from 'react';
import '../../styles/quiz.css';

const QuizQuestion = ({ question, index, selected, onSelect, type }) => {
  const getOptionLabel = (index) => String.fromCharCode(65 + index);

  if (type === 'truefalse') {
    return (
      <div className="quiz-question">
        <h4 className="question-text">
          {index + 1}. {question.question}
        </h4>
        <div className="truefalse-options">
          {['True', 'False'].map((option) => (
            <button
              key={option}
              className={`tf-option ${selected === option ? 'selected' : ''}`}
              onClick={() => onSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'shortanswer') {
    return (
      <div className="quiz-question">
        <h4 className="question-text">
          {index + 1}. {question.question}
        </h4>
        <textarea
          className="short-answer"
          placeholder="Type your answer here..."
          value={selected || ''}
          onChange={(e) => onSelect(e.target.value)}
          rows="3"
        />
      </div>
    );
  }

  return (
    <div className="quiz-question">
      <h4 className="question-text">
        {index + 1}. {question.question}
      </h4>
      <div className="options-grid">
        {question.options.map((option, optIndex) => (
          <button
            key={optIndex}
            className={`option-btn ${selected === option ? 'selected' : ''}`}
            onClick={() => onSelect(option)}
          >
            <span className="option-label">{getOptionLabel(optIndex)}</span>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizQuestion;