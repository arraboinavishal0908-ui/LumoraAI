import os
import sys

# Ensure the project root directory is added to sys.path for Windows multiprocessing
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from fastapi import FastAPI
from dotenv import load_dotenv
from sqlalchemy import text

from app.database.database import Base, engine
from app.database import base

from app.api.auth import router as auth_router
from app.api import users
from app.api import questions
from app.api import attempts
from app.api import progress
from app.api import passages
from app.api import learning

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI application
app = FastAPI(
    title="LumoraAI",
    description="AI-Powered Adaptive Learning Platform",
    version="1.0.0",
)

# Register API routers
app.include_router(auth_router)
app.include_router(users.router)
app.include_router(questions.router)
app.include_router(attempts.router)
app.include_router(progress.router)
app.include_router(passages.router)
app.include_router(learning.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to LumoraAI 🚀",
        "status": "Backend is running successfully!"
    }


@app.get("/health")
def health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected"
        }

    except Exception as e:
        return {
            "status": "unhealthy",
            "database": str(e)
        }