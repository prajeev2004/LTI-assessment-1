from typing import List, Dict
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import uuid

class VectorStore:
    def __init__(self):
        self.collections = {}
    
    def create_collection(self, resume_id: str):
        collection_name = f"resume_{resume_id}"
        self.collections[collection_name] = {
            'documents': [],
            'embeddings': [],
            'ids': []
        }
        return collection_name
    
    def add_chunks(self, resume_id: str, chunks: List[str], embeddings: List[List[float]]):
        collection_name = f"resume_{resume_id}"
        
        if collection_name not in self.collections:
            self.create_collection(resume_id)
        
        collection = self.collections[collection_name]
        
        for chunk, embedding in zip(chunks, embeddings):
            collection['documents'].append(chunk)
            collection['embeddings'].append(embedding)
            collection['ids'].append(str(uuid.uuid4()))
    
    def search(self, resume_id: str, query_embedding: List[float], top_k: int = 3) -> List[str]:
        collection_name = f"resume_{resume_id}"
        
        if collection_name not in self.collections:
            return []
        
        collection = self.collections[collection_name]
        
        if not collection['embeddings']:
            return []
        
        query_array = np.array(query_embedding).reshape(1, -1)
        embeddings_array = np.array(collection['embeddings'])
        
        similarities = cosine_similarity(query_array, embeddings_array)[0]
        top_indices = np.argsort(similarities)[-top_k:][::-1]
        results = [collection['documents'][i] for i in top_indices]
        
        return results

vector_store = VectorStore()
