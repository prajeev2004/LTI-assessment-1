from fastapi import APIRouter, UploadFile, File, HTTPException
from app.models.schemas import UploadResponse
from app.services.pdf_parser import extract_text
from app.services.chunker import chunk_text
from app.services.embeddings import embedding_service
from app.services.vector_store import vector_store
import uuid
import os
import shutil

router = APIRouter()

uploaded_data = {}

@router.post("/upload", response_model=UploadResponse)
async def upload_documents(
    resume: UploadFile = File(...),
    job_description: UploadFile = File(...)
):
    try:
        resume_id = str(uuid.uuid4())
        temp_dir = f"temp_{resume_id}"
        os.makedirs(temp_dir, exist_ok=True)
        
        resume_path = os.path.join(temp_dir, resume.filename)
        jd_path = os.path.join(temp_dir, job_description.filename)
        
        with open(resume_path, "wb") as buffer:
            shutil.copyfileobj(resume.file, buffer)
        
        with open(jd_path, "wb") as buffer:
            shutil.copyfileobj(job_description.file, buffer)
        
        resume_ext = resume.filename.split('.')[-1]
        jd_ext = job_description.filename.split('.')[-1]
        
        resume_text = extract_text(resume_path, resume_ext)
        jd_text = extract_text(jd_path, jd_ext)
        
        if not resume_text or not jd_text:
            raise HTTPException(status_code=400, detail="Could not extract text from files")
        
        chunks = chunk_text(resume_text)
        
        if not chunks:
            raise HTTPException(status_code=400, detail="Resume text is too short")
        
        embeddings = embedding_service.generate_embeddings(chunks)
        
        vector_store.create_collection(resume_id)
        vector_store.add_chunks(resume_id, chunks, embeddings)
        
        uploaded_data[resume_id] = {
            'resume_text': resume_text,
            'jd_text': jd_text,
            'chunks': chunks
        }
        
        shutil.rmtree(temp_dir)
        
        return UploadResponse(
            message="Documents uploaded successfully",
            resume_id=resume_id
        )
    
    except Exception as e:
        print(f"ERROR in upload endpoint: {str(e)}")
        print(f"Error type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        
        if 'temp_dir' in locals() and os.path.exists(temp_dir):
            shutil.rmtree(temp_dir)
        raise HTTPException(status_code=500, detail=str(e))
