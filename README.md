# StudyAI – Smart AI Study Companion & Quiz Generator

> **Study Smarter, Not Harder**

StudyAI is an AI-powered web application designed to help students transform study materials into interactive learning resources. It enables users to upload notes or documents and automatically generate summaries, flashcards, quizzes, personalized study schedules, and performance analytics using Generative AI.

The project was developed as a Final Year Engineering Project with the objective of simplifying the learning process through intelligent automation while providing students with a personalized study experience.

---

# Table of Contents

- Introduction
- Features
- Technology Stack
- System Architecture
- Project Structure
- Installation Guide
- Configuration
- Running the Project
- API Endpoints
- Workflow
- Screenshots
- Future Enhancements
- Troubleshooting
- Contributors
- License

---

# Introduction

Traditional study methods often require students to spend significant time creating notes, revision materials, quizzes, and study plans manually. StudyAI addresses this challenge by using Artificial Intelligence to automatically process educational content and generate structured learning resources.

The application accepts study materials in PDF, DOCX, TXT formats or direct text input and converts them into concise summaries, flashcards, quizzes, and adaptive study schedules. It also tracks quiz performance to identify weak topics and visualize learning progress.

---

# Features

### Study Material Upload

- Upload PDF files
- Upload DOCX files
- Upload TXT files
- Paste text directly
- Automatic text extraction
- Word count calculation
- Material preview

---

### AI Summary Generation

Automatically generates:

- Topic overview
- Key concepts
- Important definitions
- Core principles
- Revision notes
- Markdown formatted content

---

### AI Flashcards

Generate interactive flashcards including:

- Question
- Answer
- Topic
- Difficulty level
- Shuffle mode
- Card navigation
- Flip animation

---

### Quiz Generator

Supports multiple quiz formats:

- Multiple Choice Questions
- True / False
- Short Answer Questions

Each question includes:

- Explanation
- Correct answer
- Topic
- Difficulty

---

### Personalized Study Schedule

Creates an AI-generated 7-day study plan based on:

- Uploaded material
- Weak topics
- Quiz performance
- Optional exam date

---

### Performance Dashboard

Displays learning analytics using Chart.js:

- Average score
- Quiz history
- Weak topics
- Materials uploaded
- Performance trends
- Progress charts

---

# Technology Stack

## Frontend

- React.js
- React Router v6
- Axios
- Chart.js
- React Markdown
- Lucide React Icons
- CSS3

---

## Backend

- Python
- Flask
- Flask-CORS
- Python Dotenv

---

## AI Integration

- Groq API
- Llama 3.3 70B Versatile

---

## Database

- Firebase Firestore

Fallback Storage:

- Local JSON Storage

---

## File Processing

- PyPDF2
- python-docx

---

# System Architecture

```
                   React Frontend
                          │
                          │ Axios Requests
                          ▼
                 Flask REST API Backend
                          │
          ┌───────────────┴───────────────┐
          ▼                               ▼
   Firebase Firestore                Groq API
          │                               │
          └───────────────┬───────────────┘
                          ▼
                   JSON Response
                          │
                          ▼
                  React Dashboard
```

---

# Project Structure

```
StudyAI
│
├── backend
│   ├── api
│   ├── data
│   ├── uploads
│   ├── app.py
│   ├── config.py
│   ├── firebase_service.py
│   ├── groq_service.py
│   ├── file_parser.py
│   ├── storage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── services
│   │   ├── styles
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Installation Guide

## Clone Repository

```bash
git clone https://github.com/yourusername/studyai.git
```

Move into project directory

```bash
cd studyai
```

---

# Backend Setup

Create Virtual Environment

```bash
python -m venv venv
```

Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux/macOS

```bash
source venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

---

# Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run Development Server

```bash
npm run dev
```

---

# Backend Configuration

Create a `.env` file inside the backend folder.

Example:

```env
GROQ_API_KEY=your_groq_api_key

FIREBASE_CREDENTIALS=firebase_credentials.json

FLASK_ENV=development

FLASK_DEBUG=True
```

---

# Frontend Configuration

Create:

```
frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# Running the Application

## Start Backend

```bash
cd backend

python app.py
```

Backend URL

```
http://localhost:5000
```

---

## Start Frontend

```bash
cd frontend

npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/health | Backend health check |
| POST | /api/upload-material | Upload study material |
| POST | /api/generate-summary | Generate AI summary |
| POST | /api/generate-flashcards | Generate flashcards |
| POST | /api/generate-quiz | Generate quiz |
| POST | /api/submit-quiz | Submit quiz answers |
| POST | /api/get-schedule | Generate study schedule |
| GET | /api/get-progress | View learning progress |

---

# Application Workflow

```
Upload Study Material
        │
        ▼
Extract Text
        │
        ▼
Store Material
        │
        ▼
Generate Summary
        │
        ▼
Generate Flashcards
        │
        ▼
Generate Quiz
        │
        ▼
Submit Quiz
        │
        ▼
Track Performance
        │
        ▼
Identify Weak Topics
        │
        ▼
Generate Study Schedule
        │
        ▼
Dashboard Analytics
```

---

# Screenshots

Add screenshots after completing the project.

- Home Page
- Upload Page
- Summary Page
- Flashcards
- Quiz
- Schedule
- Dashboard

---

# Future Enhancements

The project can be further improved by introducing:

- Voice-based study assistant
- AI chatbot for doubt clarification
- OCR support for handwritten notes
- Multi-language learning support
- Offline mode
- PDF summary export
- Flashcard sharing
- Leaderboards
- Collaborative study rooms
- Mobile application

---

# Troubleshooting

### Groq API Error

- Verify API key
- Check internet connection
- Confirm Groq service availability

---

### Firebase Error

- Verify credentials JSON
- Check Firestore rules
- Ensure project configuration is correct

---

### React Build Error

```bash
npm install
```

Restart:

```bash
npm run dev
```

---

### Flask Error

Activate virtual environment

```bash
venv\Scripts\activate
```

Install requirements

```bash
pip install -r requirements.txt
```

---

---

# License

This project is developed for educational and academic purposes.

Feel free to extend and modify it for learning, research, or personal use.
