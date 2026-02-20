from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import upload, analysis, chat

app = FastAPI(
    title="AI Resume Screening Tool",
    description="RAG-powered resume screening with Gemini API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router, tags=["Upload"])
app.include_router(analysis.router, tags=["Analysis"])
app.include_router(chat.router, tags=["Chat"])

@app.get("/")
async def root():
    return {
        "message": "AI Resume Screening Tool API",
        "version": "1.0.0",
        "endpoints": {
            "upload": "/upload",
            "analysis": "/analysis/{resume_id}",
            "chat": "/chat"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
