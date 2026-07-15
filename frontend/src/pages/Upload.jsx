import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import UploadBox from '../components/UploadBox';
import { uploadMaterial } from '../services/api';
import '../../styles/upload.css';

const Upload = () => {
  const navigate = useNavigate();
  const { setMaterialId, setMaterialText, loading, setLoading, setError } = useAppContext();
  const [uploadProgress, setUploadProgress] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    setUploadProgress('Uploading file...');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await uploadMaterial(formData);
      
      if (response.success) {
        setMaterialId(response.material_id);
        setMaterialText(response.text_preview || '');
        setUploadProgress('Upload successful!');
        setTimeout(() => {
          navigate('/summary');
        }, 1500);
      } else {
        setError(response.error || 'Upload failed');
        setUploadProgress(null);
      }
    } catch (error) {
      setError(error.error || 'Failed to upload file');
      setUploadProgress(null);
    } finally {
      setLoading(false);
    }
  };

  const handleTextUpload = async (text) => {
    setLoading(true);
    setError(null);
    setUploadProgress('Uploading text...');

    try {
      const formData = new FormData();
      formData.append('text', text);

      const response = await uploadMaterial(formData);
      
      if (response.success) {
        setMaterialId(response.material_id);
        setMaterialText(response.text_preview || text);
        setUploadProgress('Upload successful!');
        setTimeout(() => {
          navigate('/summary');
        }, 1500);
      } else {
        setError(response.error || 'Upload failed');
        setUploadProgress(null);
      }
    } catch (error) {
      setError(error.error || 'Failed to upload text');
      setUploadProgress(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h2>Upload Study Material</h2>
        <p>Upload files or paste text to generate summaries, flashcards, quizzes, and schedules</p>
      </div>

      {uploadProgress && (
        <div className="upload-progress">
          <div className="progress-message">{uploadProgress}</div>
        </div>
      )}

      <UploadBox
        onFileUpload={handleFileUpload}
        onTextUpload={handleTextUpload}
        loading={loading}
      />

      <div className="upload-info">
        <div className="info-card">
          <h4>📄 Supported Formats</h4>
          <ul>
            <li>PDF documents</li>
            <li>DOCX (Word) files</li>
            <li>TXT text files</li>
          </ul>
        </div>
        <div className="info-card">
          <h4>📝 Features</h4>
          <ul>
            <li>Extract text automatically</li>
            <li>Generate summaries</li>
            <li>Create flashcards</li>
            <li>Build quizzes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Upload;