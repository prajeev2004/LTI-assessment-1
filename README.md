# AI-Powered Resume Screening Tool (RAG + Gemini)

A full-stack application that uses Retrieval-Augmented Generation (RAG) with Google's Gemini API to analyze resumes against job descriptions and provide intelligent chat-based Q&A.

## Features

- Upload resume and job description (PDF/TXT)
- AI-powered match scoring
- Extract skills, experience, and education
- Identify strengths and gaps
- RAG-based chat interface for candidate questions
- Real-time vector search using ChromaDB
- Semantic embeddings with Sentence-Transformers

## Architecture

```
Frontend (React) → Backend (FastAPI) → Document Processing
                                     ↓
                              Resume Chunking
                                     ↓
                              Embedding Generation
                                     ↓
                              Vector Database (ChromaDB)
                                     ↓
                              RAG Pipeline → Gemini LLM
```

## Tech Stack

### Backend
- Python 3.10+
- FastAPI
- Google Gemini API
- Sentence-Transformers (embeddings)
- ChromaDB (vector database)
- pdfplumber (PDF parsing)

### Frontend
- React 18
- Vite
- Axios

## Project Structure

```
resume-screening-rag/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app
│   │   ├── api/
│   │   │   ├── upload.py        # Upload endpoints
│   │   │   ├── analysis.py      # Analysis endpoints
│   │   │   └── chat.py          # RAG chat endpoints
│   │   ├── services/
│   │   │   ├── pdf_parser.py    # PDF/TXT extraction
│   │   │   ├── chunker.py       # Text chunking
│   │   │   ├── embeddings.py    # Embedding generation
│   │   │   ├── vector_store.py  # ChromaDB operations
│   │   │   ├── matcher.py       # Match scoring logic
│   │   │   └── rag.py           # RAG pipeline
│   │   └── models/
│   │       └── schemas.py       # Pydantic models
│   ├── requirements.txt
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── UploadResume.jsx
    │   │   ├── MatchScore.jsx
    │   │   ├── Insights.jsx
    │   │   └── ChatBox.jsx
    │   ├── pages/
    │   │   └── Home.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── index.html
```

## Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- Google Gemini API key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
Edit `.env` file and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

5. Run the backend:
```bash
uvicorn app.main:app --reload
```

Backend will run on: http://localhost:8000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:3000

## API Endpoints

### POST /upload
Upload resume and job description files.

**Request:** multipart/form-data
- `resume`: PDF or TXT file
- `job_description`: PDF or TXT file

**Response:**
```json
{
  "message": "Documents uploaded successfully",
  "resume_id": "uuid"
}
```

### GET /analysis/{resume_id}
Get resume analysis and match score.

**Response:**
```json
{
  "match_score": 75.5,
  "strengths": ["Python", "React", "AWS"],
  "gaps": ["Kubernetes", "Docker"],
  "summary": "AI-generated assessment",
  "skills": ["Python", "JavaScript", ...],
  "experience": ["Senior Developer at...", ...],
  "education": ["BS Computer Science", ...]
}
```

### POST /chat
Ask questions about the candidate using RAG.

**Request:**
```json
{
  "resume_id": "uuid",
  "question": "Does the candidate have database experience?"
}
```

**Response:**
```json
{
  "answer": "Yes, the candidate has 3 years of experience with PostgreSQL...",
  "sources": ["Relevant resume chunks"]
}
```

## RAG Implementation

This project implements TRUE RAG (not just sending full resume to LLM):

1. **Document Processing**: Extract text from PDF/TXT
2. **Chunking**: Split resume into 500-character chunks with 50-char overlap
3. **Embedding Generation**: Use Sentence-Transformers to create embeddings
4. **Vector Storage**: Store embeddings in ChromaDB
5. **Query Processing**: Convert user question to embedding
6. **Retrieval**: Search vector DB for top 3 relevant chunks
7. **Generation**: Pass only retrieved chunks + question to Gemini

## Usage

1. Open http://localhost:3000
2. Upload a resume (PDF/TXT)
3. Upload a job description (PDF/TXT)
4. View instant analysis with match score
5. Ask questions in the chat interface

### Example Questions
- "Does the candidate have a degree from a state university?"
- "Can they lead a backend team?"
- "What is their experience with PostgreSQL?"
- "What programming languages do they know?"

## Sample Files

Sample resumes and job descriptions are provided in the `samples/` directory for testing.

## Development

### Backend Testing
```bash
cd backend
python -m pytest
```

### Frontend Build
```bash
cd frontend
npm run build
```

## Troubleshooting

### Common Issues

1. **Gemini API Error**: Ensure your API key is valid and set in `.env`
2. **CORS Error**: Backend CORS is configured for all origins in development
3. **File Upload Error**: Check file size limits and format (PDF/TXT only)
4. **Vector Store Error**: ChromaDB creates collections automatically

## License

MIT

## Author

Created for LTI Assessment
