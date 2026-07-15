import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/home.css'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">Welcome to StudyAI</h1>
        <p className="home-subtitle">
          Your intelligent study companion for smarter learning
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginTop: '40px'
      }}>
        <div style={{ 
          background: '#1F2937', 
          padding: '24px', 
          borderRadius: '16px',
          textAlign: 'center',
          cursor: 'pointer',
          border: '1px solid rgba(255,255,255,0.05)'
        }} onClick={() => navigate('/upload')}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>📤</div>
          <h3 style={{ color: '#F9FAFB' }}>Upload Material</h3>
          <p style={{ color: '#9CA3AF', fontSize: '14px' }}>Upload PDF, DOCX, or TXT</p>
        </div>
        
        <div style={{ 
          background: '#1F2937', 
          padding: '24px', 
          borderRadius: '16px',
          textAlign: 'center',
          cursor: 'pointer',
          border: '1px solid rgba(255,255,255,0.05)'
        }} onClick={() => navigate('/summary')}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>📝</div>
          <h3 style={{ color: '#F9FAFB' }}>Generate Summary</h3>
          <p style={{ color: '#9CA3AF', fontSize: '14px' }}>AI-powered summaries</p>
        </div>
        
        <div style={{ 
          background: '#1F2937', 
          padding: '24px', 
          borderRadius: '16px',
          textAlign: 'center',
          cursor: 'pointer',
          border: '1px solid rgba(255,255,255,0.05)'
        }} onClick={() => navigate('/quiz')}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎯</div>
          <h3 style={{ color: '#F9FAFB' }}>Quiz Generator</h3>
          <p style={{ color: '#9CA3AF', fontSize: '14px' }}>Test your knowledge</p>
        </div>
      </div>
    </div>
  )
}

export default Home