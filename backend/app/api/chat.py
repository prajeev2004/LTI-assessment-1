from fastapi import APIRouter, HTTPException
from app.models.schemas import ChatRequest, ChatResponse
from app.services.embeddings import embedding_service
from app.services.vector_store import vector_store
from app.services.rag import rag_service
from app.api.upload import uploaded_data

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat_with_resume(request: ChatRequest):
    try:
        data = uploaded_data.get(request.resume_id)
        if not data:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        question_embedding = embedding_service.generate_embedding(request.question)
        
        relevant_chunks = vector_store.search(
            request.resume_id,
            question_embedding,
            top_k=3
        )
        
        if not relevant_chunks:
            return ChatResponse(
                answer="I couldn't find relevant information in the resume to answer this question.",
                sources=[]
            )
        
        answer = rag_service.generate_answer(request.question, relevant_chunks)
        
        return ChatResponse(
            answer=answer,
            sources=relevant_chunks
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
