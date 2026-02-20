# AI Resume Screening Tool - Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              USER INTERFACE                             │
│                         (React + Vite Frontend)                         │
└────────────────────────────────┬────────────────────────────────────────┘
                                 │
                                 │ HTTP Requests
                                 ▼
┌───────────────────────────────────────────────────────────────────────┐
│                           BACKEND API                                 │
│                        (FastAPI + Python)                             │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                 │
│  │   Upload     │  │   Analysis   │  │     Chat     │                 │ 
│  │   Endpoint   │  │   Endpoint   │  │   Endpoint   │                 │
│  └──────┬───────┘  └───────┬──────┘  └──────┬───────┘                 │
│         │                  │                │                         │
└─────────┼──────────────────┼────────────────┼─────────────────────────┘
          │                  │                │
          ▼                  ▼                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          CORE SERVICES                                  │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐   ┌──────────────┐                  │
│  │ PDF Parser   │  │   Matcher    │   │  RAG Service │                  │
│  │              │  │              │   │              │                  │
│  │ Extract Text │  │ Match Score  │ ↔ │ Gemini API   │                  │
│  └──────┬───────┘  │ Skills       │   │ Q&A          │                  │
│         │          │ Experience   │   │ Summary      │                  │
│         │          │ Education    │   └──────────────┘                  │
│         │          └──────────────┘         ↑                           │
│         │                                   │                           │
│         ▼                                   │                           │
│  ┌──────────────┐                           │                           │
│  │   Chunker    │                           │                           │
│  │              │                           │                           │
│  │ Split Text   │                           │                           │
│  └──────┬───────┘                           │                           │
│         │                                   │                           │
│         ▼                                   │                           │
│  ┌──────────────┐                           │                           │
│  │  Embeddings  │⟵─────────────────────────┘                           │
│  │              │                                                       │
│  │ Sentence     │                                                       │
│  │ Transformers │                                                       │
│  └──────┬───────┘                                                       │
│         │                                                               │
│         ▼                                                               │
│  ┌──────────────┐                                                       │
│  │ Vector Store │                                                       │
│  │              │                                                       │
│  │ In-Memory    │                                                       │
│  │ Cosine Sim   │                                                       │
│  └──────────────┘                                                       │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
                                 │
                                 │ API Calls
                                 ▼
                    ┌────────────────────────┐
                    │   Google Gemini API    │
                    │                        │
                    │   LLM for Generation   │
                    └────────────────────────┘
```

## Workflow Steps

### 1. Upload Phase

User → Upload Resume + Job Description
  ↓
PDF Parser extracts text
  ↓
Chunker splits resume into chunks
  ↓
Embeddings service generates vectors
  ↓
Vector Store saves chunks + embeddings


### 2. Analysis Phase

User requests analysis
  ↓
Matcher calculates match score
  ↓
Matcher extracts skills, experience, education
  ↓
RAG Service generates summary via Gemini
  ↓
Results displayed to user


### 3. Chat Phase

User asks question
  ↓
Embeddings service converts question to vector
  ↓
Vector Store finds relevant resume chunks
  ↓
RAG Service sends chunks + question to Gemini
  ↓
Answer returned to user with sources

