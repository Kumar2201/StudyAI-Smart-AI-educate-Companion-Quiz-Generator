import json
import os
from dotenv import load_dotenv
from groq import Groq
from config import Config

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))

api_key = (Config.GROQ_API_KEY or os.getenv("GROQ_API_KEY") or "").strip()

if api_key:
    try:
        client = Groq(api_key=api_key)
        client_status = "Groq client ready."
    except Exception as exc:
        client = None
        client_status = f"Groq client initialization failed: {exc}"
else:
    client = None
    client_status = "GROQ_API_KEY is not set. Add it to backend/.env or as an environment variable."