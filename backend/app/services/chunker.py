from typing import List

def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
    if not text:
        return []
    
    chunks = []
    start = 0
    text_length = len(text)
    
    while start < text_length:
        end = min(start + chunk_size, text_length)
        
        # Try to break at sentence boundary
        if end < text_length:
            sentence_end = text.rfind('.', start, end)
            if sentence_end > start:
                end = sentence_end + 1
            else:
                # Try to break at word boundary
                space = text.rfind(' ', start, end)
                if space > start:
                    end = space
        
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        
        # Move start position forward
        if end >= text_length:
            break
        
        # Ensure we always move forward to prevent infinite loop
        next_start = end - overlap
        if next_start <= start:
            next_start = start + 1
        
        start = next_start
    
    return chunks
