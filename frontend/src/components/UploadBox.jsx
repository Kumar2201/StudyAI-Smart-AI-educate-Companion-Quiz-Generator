import React, { useState, useRef } from 'react';
import { Upload, File, X, FileText } from 'lucide-react';
import '../../styles/upload.css';

const UploadBox = ({ onFileUpload, onTextUpload, loading }) => {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState('file');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      onFileUpload(droppedFile);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      onFileUpload(selectedFile);
    }
  };

  const handleTextSubmit = () => {
    if (text.trim()) {
      onTextUpload(text);
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-container">
      <div className="upload-tabs">
        <button
          className={`tab-btn ${activeTab === 'file' ? 'active' : ''}`}
          onClick={() => setActiveTab('file')}
        >
          <File size={18} />
          Upload File
        </button>
        <button
          className={`tab-btn ${activeTab === 'text' ? 'active' : ''}`}
          onClick={() => setActiveTab('text')}
        >
          <FileText size={18} />
          Paste Text
        </button>
      </div>

      {activeTab === 'file' && (
        <div
          className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,.docx,.txt"
            style={{ display: 'none' }}
          />
          {file ? (
            <div className="file-preview">
              <File size={40} />
              <div className="file-info">
                <span className="file-name">{file.name}</span>
                <span className="file-size">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </div>
              <button className="remove-file" onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}>
                <X size={20} />
              </button>
            </div>
          ) : (
            <div className="upload-placeholder">
              <Upload size={48} />
              <h3>Drop your file here</h3>
              <p>or click to browse</p>
              <span className="file-types">Supports PDF, DOCX, TXT</span>
            </div>
          )}
        </div>
      )}

      {activeTab === 'text' && (
        <div className="text-upload">
          <textarea
            className="text-area"
            placeholder="Paste your study material here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="8"
          />
          <button
            className="submit-text-btn"
            onClick={handleTextSubmit}
            disabled={!text.trim() || loading}
          >
            {loading ? 'Uploading...' : 'Submit Text'}
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadBox;