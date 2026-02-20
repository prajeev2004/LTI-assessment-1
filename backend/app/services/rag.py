import google.generativeai as genai
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()

class RAGService:
    def __init__(self):
        api_key = os.getenv('GEMINI_API_KEY')
        if not api_key or api_key == 'your_gemini_api_key_here':
            raise ValueError("Please set GEMINI_API_KEY in .env file")
        
        genai.configure(api_key=api_key)
        
        model_name = None
        try:
            print("Checking available Gemini models...")
            for model in genai.list_models():
                if 'generateContent' in model.supported_generation_methods:
                    model_name = model.name.replace('models/', '')
                    print(f"Found available model: {model_name}")
                    break
        except Exception as e:
            print(f"Could not list models: {e}")
        
        model_attempts = [
            model_name,
            'gemini-pro',
            'gemini-1.5-flash',
            'gemini-1.5-pro',
            'gemini-1.0-pro'
        ]
        
        self.model = None
        for attempt in model_attempts:
            if attempt:
                try:
                    print(f"Attempting to use model: {attempt}")
                    self.model = genai.GenerativeModel(attempt)
                    test_response = self.model.generate_content("Hello")
                    print(f"✓ Successfully initialized with model: {attempt}")
                    break
                except Exception as e:
                    print(f"✗ Failed to use {attempt}: {str(e)}")
                    continue
        
        if not self.model:
            raise ValueError("Could not initialize any Gemini model. Please check your API key and internet connection.")
    
    def generate_answer(self, question: str, context_chunks: List[str]) -> str:
        if not context_chunks:
            return "I don't have enough information from the resume to answer this question."
        
        context = "\n\n".join([f"Context {i+1}: {chunk}" for i, chunk in enumerate(context_chunks)])
        
        prompt = f"""You are an AI assistant helping recruiters analyze resumes. 
Based ONLY on the following resume excerpts, answer the question accurately and concisely.

Resume Information:
{context}

Question: {question}

Instructions:
- Answer based ONLY on the provided resume information
- If the information is not in the resume excerpts, say "This information is not available in the resume"
- Be specific and cite relevant details from the resume
- Keep your answer concise and professional

Answer:"""
        
        try:
            response = self.model.generate_content(prompt)
            if response and hasattr(response, 'text'):
                return response.text
            elif response and hasattr(response, 'parts'):
                return ''.join(part.text for part in response.parts)
            else:
                return "Unable to generate response. Please try again."
        except Exception as e:
            error_msg = str(e)
            print(f"Error in generate_answer: {error_msg}")
            
            if "404" in error_msg or "not found" in error_msg.lower():
                return "Model configuration error. Please check the backend logs and restart the server."
            elif "API key" in error_msg:
                return "API key error. Please verify your Gemini API key in the .env file."
            else:
                return f"Error generating response: {error_msg}"
    
    def generate_summary(self, resume_text: str, match_score: float, strengths: List[str], gaps: List[str]) -> str:
        prompt = f"""As a recruitment AI, provide a brief professional assessment of this candidate.

Match Score: {match_score}%
Key Strengths: {', '.join(strengths[:5]) if strengths else 'None identified'}
Missing Skills: {', '.join(gaps[:5]) if gaps else 'None identified'}

Resume Summary:
{resume_text[:1000]}

Provide a 2-3 sentence overall assessment focusing on:
1. Candidate's fit for the role
2. Notable strengths
3. Key development areas

Assessment:"""
        
        try:
            response = self.model.generate_content(prompt)
            if response and hasattr(response, 'text'):
                return response.text
            elif response and hasattr(response, 'parts'):
                return ''.join(part.text for part in response.parts)
            else:
                return f"Unable to generate summary. Match score: {match_score}%"
        except Exception as e:
            print(f"Error in generate_summary: {str(e)}")
            return f"Unable to generate summary. Match score: {match_score}%"

rag_service = RAGService()
