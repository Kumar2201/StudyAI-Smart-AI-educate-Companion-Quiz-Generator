import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import Flashcard from '../components/Flashcard';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateFlashcards } from '../services/api';
import '../../styles/flashcards.css';

const Flashcards = () => {
  const { materialId, flashcards, setFlashcards, loading, setLoading, setError } = useAppContext();
  const [numCards, setNumCards] = useState(10);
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
      const response = await generateFlashcards(materialId, numCards);
      
      if (response.success) {
        setFlashcards({ flashcards: response.flashcards.flashcards });
      } else {
        setError(response.error || 'Failed to generate flashcards');
      }
    } catch (error) {
      setError(error.error || 'Failed to generate flashcards');
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    setFlashcards(null);
    handleGenerate();
  };

  if (!materialId) {
    return (
      <div className="flashcards-page">
        <div className="empty-state">
          <div className="empty-icon">🃏</div>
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
    <div className="flashcards-page">
      <div className="flashcards-header">
        <h2>Flashcards</h2>
        <p>Generate interactive flashcards from your study material</p>
      </div>

      {!flashcards && !isGenerating && (
        <div className="flashcards-setup">
          <div className="setup-card">
            <h3>Flashcard Settings</h3>
            <div className="setup-group">
              <label>Number of Flashcards</label>
              <input
                type="number"
                min="5"
                max="50"
                value={numCards}
                onChange={(e) => setNumCards(Math.min(50, Math.max(5, parseInt(e.target.value) || 10)))}
              />
            </div>
            <button className="generate-flashcards-btn" onClick={handleGenerate}>
              Generate Flashcards
            </button>
          </div>
        </div>
      )}

      {isGenerating && (
        <LoadingSpinner
          message="Generating flashcards..."
          subMessage="This may take 15-30 seconds"
        />
      )}

      {flashcards && (
        <Flashcard
          flashcards={flashcards}
          onRegenerate={handleRegenerate}
        />
      )}
    </div>
  );
};

export default Flashcards;