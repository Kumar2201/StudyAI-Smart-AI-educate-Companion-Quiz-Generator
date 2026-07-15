import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { generateSummary } from '../services/api';
import '../../styles/summary.css';

const Summary = () => {
  const { materialId, summary, setSummary, loading, setLoading, setError } = useAppContext();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateSummary = async () => {
    if (!materialId) {
      setError('Please upload material first');
      return;
    }

    setIsGenerating(true);
    setLoading(true);
    setError(null);

    try {
      const response = await generateSummary(materialId);
      
      if (response.success) {
        setSummary(response.summary);
      } else {
        setError(response.error || 'Failed to generate summary');
      }
    } catch (error) {
      setError(error.error || 'Failed to generate summary');
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      alert('Summary copied to clipboard!');
    }
  };

  const handleDownload = () => {
    if (summary) {
      const blob = new Blob([summary], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'summary.md';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleRegenerate = () => {
    setSummary(null);
    handleGenerateSummary();
  };

  if (!materialId) {
    return (
      <div className="summary-page">
        <div className="empty-state">
          <div className="empty-icon">📄</div>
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
    <div className="summary-page">
      <div className="summary-header">
        <h2>AI Summary</h2>
        <p>Get a comprehensive AI-powered summary of your study material</p>
      </div>

      {!summary && !isGenerating && (
        <div className="summary-actions">
          <button className="generate-summary-btn" onClick={handleGenerateSummary}>
            Generate Summary
          </button>
        </div>
      )}

      {isGenerating && (
        <LoadingSpinner
          message="Generating your summary..."
          subMessage="This may take 15-30 seconds"
        />
      )}

      {summary && (
        <SummaryCard
          summary={summary}
          onCopy={handleCopy}
          onDownload={handleDownload}
          onRegenerate={handleRegenerate}
          loading={false}
        />
      )}
    </div>
  );
};

export default Summary;