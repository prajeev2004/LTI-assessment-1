from fastapi import APIRouter, HTTPException
from app.models.schemas import AnalysisResponse
from app.services.matcher import (
    calculate_match_score,
    extract_skills,
    extract_experience,
    extract_education
)
from app.services.rag import rag_service
from app.api.upload import uploaded_data

router = APIRouter()

@router.get("/analysis/{resume_id}", response_model=AnalysisResponse)
async def analyze_resume(resume_id: str):
    try:
        data = uploaded_data.get(resume_id)
        if not data:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        resume_text = data['resume_text']
        jd_text = data['jd_text']
        
        match_score, strengths, gaps = calculate_match_score(resume_text, jd_text)
        
        skills = extract_skills(resume_text)
        experience = extract_experience(resume_text)
        education = extract_education(resume_text)
        
        summary = rag_service.generate_summary(resume_text, match_score, strengths, gaps)
        
        return AnalysisResponse(
            match_score=match_score,
            strengths=strengths[:10],
            gaps=gaps[:10],
            summary=summary,
            skills=skills[:15],
            experience=experience,
            education=education
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
