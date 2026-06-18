from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware
from gemini_utils import quiz_gen
from pydantic import BaseModel
from dotenv import load_dotenv
import os
from typing import Literal
import json

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

class Quiz(BaseModel):
    num_questions: int
    topic: str
    difficulty: Literal['intern', 'junior', 'regular', 'senior', 'expert'] | None = 'regular' 
    model: str | None = "gemini-3.1-flash-lite"
    language: Literal['english', 'spanish', 'brasilian portuguese', 'portuguese', 'french', 'german', 'italian', 'japanese', 'korean'] | None = "english"

@app.post("/quiz_gen/", status_code= status.HTTP_200_OK)
async def generate_quiz(quiz: Quiz):
    quiz_questions = quiz_gen(api_key, quiz.model, quiz.num_questions, quiz.topic, quiz.difficulty, quiz.language)
    return json.loads(quiz_questions.text)
