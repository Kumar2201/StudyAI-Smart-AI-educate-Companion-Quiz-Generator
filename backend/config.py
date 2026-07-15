import os
from dotenv import load_dotenv

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


class Config:
    DEBUG = True
    HOST = "0.0.0.0"
    PORT = 5000
    GROQ_API_KEY = (os.getenv("GROQ_API_KEY") or "").strip()
    GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile").strip()
    GROQ_TEMPERATURE = float(os.getenv("GROQ_TEMPERATURE", "0.3"))
    GROQ_MAX_TOKENS = int(os.getenv("GROQ_MAX_TOKENS", "3000"))
    FIREBASE_CREDENTIALS = os.path.join(BASE_DIR, "firebase_credentials.json")
    DATA_FOLDER = os.path.join(BASE_DIR, "data")
    MATERIALS_FILE = os.path.join(DATA_FOLDER, "materials.json")
    SUMMARIES_FILE = os.path.join(DATA_FOLDER, "summaries.json")
    FLASHCARDS_FILE = os.path.join(DATA_FOLDER, "flashcards.json")
    QUIZZES_FILE = os.path.join(DATA_FOLDER, "quizzes.json")
    PROGRESS_FILE = os.path.join(DATA_FOLDER, "progress.json")
    SCHEDULE_FILE = os.path.join(DATA_FOLDER, "schedule.json")
    UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
    ALLOWED_EXTENSIONS = {"pdf", "docx", "txt"}
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB


config = {
    "development": Config,
    "production": Config,
    "testing": Config,
}