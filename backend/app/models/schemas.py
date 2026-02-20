from pydantic import BaseModel
from typing import List, Optional

class UploadResponse(BaseModel):
    message: str
    resume_id: str

class AnalysisResponse(BaseModel):
    match_score: float
    strengths: List[str]
    gaps: List[str]
    summary: str
    skills: List[str]
    experience: List[str]
    education: List[str]

class ChatRequest(BaseModel):
    question: str
    resume_id: str

class ChatResponse(BaseModel):
    answer: str
    sources: List[str]
