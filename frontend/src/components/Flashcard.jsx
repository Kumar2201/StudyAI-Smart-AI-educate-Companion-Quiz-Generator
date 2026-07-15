import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Shuffle, RefreshCw, Check } from 'lucide-react';
import '../../styles/flashcards.css';

const Flashcard = ({ flashcards, onRegenerate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState(new Set());

  if (!flashcards || !flashcards.flashcards || flashcards.flashcards.length === 0) {
    return null;
  }

  const cards = flashcards.flashcards;
  const totalCards = cards.length;

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
    setIsFlipped(false);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
    setIsFlipped(false);
  };

  const shuffleCards = () => {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    flashcards.flashcards = shuffled;
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
  };

  const toggleKnown = () => {
    const newKnown = new Set(knownCards);
    if (newKnown.has(currentIndex)) {
      newKnown.delete(currentIndex);
    } else {
      newKnown.add(currentIndex);
    }
    setKnownCards(newKnown);
  };

  const restart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const card = cards[currentIndex];
  const isKnown = knownCards.has(currentIndex);
  const progress = (knownCards.size / totalCards) * 100;

  return (
    <div className="flashcard-container">
      <div className="flashcard-progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="progress-text">
          {knownCards.size} / {totalCards} known
        </span>
      </div>

      <div className="flashcard-wrapper">
        <div className={`flashcard ${isFlipped ? 'flipped' : ''}`} onClick={() => setIsFlipped(!isFlipped)}>
          <div className="flashcard-front">
            <div className="flashcard-content">
              <span className="flashcard-number">{currentIndex + 1} / {totalCards}</span>
              <h3>{card.front}</h3>
              <div className="flashcard-meta">
                <span className="topic-badge">{card.topic}</span>
                <span className={`difficulty-badge ${card.difficulty}`}>
                  {card.difficulty}
                </span>
              </div>
              <p className="click-hint">Click to flip</p>
            </div>
          </div>
          <div className="flashcard-back">
            <div className="flashcard-content">
              <span className="flashcard-number">{currentIndex + 1} / {totalCards}</span>
              <p className="answer-text">{card.back}</p>
              <button
                className={`known-btn ${isKnown ? 'known' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleKnown();
                }}
              >
                <Check size={18} />
                {isKnown ? 'Known' : 'Mark as Known'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flashcard-controls">
        <button className="control-btn" onClick={prevCard}>
          <ChevronLeft size={20} />
        </button>
        <div className="control-group">
          <button className="control-btn" onClick={shuffleCards}>
            <Shuffle size={18} />
          </button>
          <button className="control-btn" onClick={restart}>
            <RefreshCw size={18} />
          </button>
        </div>
        <button className="control-btn" onClick={nextCard}>
          <ChevronRight size={20} />
        </button>
      </div>

      <button className="regenerate-flashcards-btn" onClick={onRegenerate}>
        <RefreshCw size={18} />
        Regenerate Flashcards
      </button>
    </div>
  );
};

export default Flashcard;