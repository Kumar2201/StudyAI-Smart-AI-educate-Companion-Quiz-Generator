import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Download, RefreshCw } from 'lucide-react';
import '../../styles/cards.css';

const SummaryCard = ({ summary, onCopy, onDownload, onRegenerate, loading }) => {
  if (!summary && !loading) {
    return null;
  }

  return (
    <div className="summary-card">
      <div className="summary-header">
        <h3>📝 Generated Summary</h3>
        <div className="summary-actions">
          <button className="action-btn" onClick={onCopy} title="Copy">
            <Copy size={18} />
          </button>
          <button className="action-btn" onClick={onDownload} title="Download">
            <Download size={18} />
          </button>
          <button className="action-btn" onClick={onRegenerate} title="Regenerate">
            <RefreshCw size={18} />
          </button>
        </div>
      </div>
      <div className="summary-content">
        {loading ? (
          <div className="summary-loading">
            <div className="spinner"></div>
            <p>Generating summary...</p>
            <span className="loading-text">This may take 15-30 seconds</span>
          </div>
        ) : (
          <ReactMarkdown>{summary}</ReactMarkdown>
        )}
      </div>
    </div>
  );
};

export default SummaryCard;