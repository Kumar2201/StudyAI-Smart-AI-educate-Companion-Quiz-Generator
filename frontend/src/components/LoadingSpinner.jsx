import React from 'react';
import '../../styles/loading.css';

const LoadingSpinner = ({ message, subMessage }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
      </div>
      {message && <p className="loading-message">{message}</p>}
      {subMessage && <span className="loading-submessage">{subMessage}</span>}
    </div>
  );
};

export default LoadingSpinner;