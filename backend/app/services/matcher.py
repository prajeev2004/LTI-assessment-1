import re
from typing import List, Dict, Tuple

def extract_skills(text: str) -> List[str]:
    skill_keywords = [
        'python', 'java', 'javascript', 'typescript', 'react', 'angular', 'vue',
        'node', 'express', 'django', 'flask', 'fastapi', 'sql', 'postgresql',
        'mysql', 'mongodb', 'redis', 'docker', 'kubernetes', 'aws', 'azure',
        'gcp', 'git', 'ci/cd', 'jenkins', 'terraform', 'ansible', 'linux',
        'machine learning', 'deep learning', 'nlp', 'computer vision', 'tensorflow',
        'pytorch', 'scikit-learn', 'pandas', 'numpy', 'api', 'rest', 'graphql',
        'microservices', 'agile', 'scrum', 'html', 'css', 'sass', 'webpack',
        'c++', 'c#', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'scala'
    ]
    
    text_lower = text.lower()
    found_skills = []
    
    for skill in skill_keywords:
        if skill in text_lower:
            found_skills.append(skill.title())
    
    return list(set(found_skills))

def extract_experience(text: str) -> List[str]:
    experiences = []
    lines = text.split('\n')
    in_experience_section = False
    
    for i, line in enumerate(lines):
        line_stripped = line.strip()
        line_lower = line_stripped.lower()
        
        if any(keyword in line_lower for keyword in ['professional experience', 'work experience', 'work history', 'employment history', 'experience']):
            if len(line_stripped) < 50:
                in_experience_section = True
                continue
        
        if in_experience_section and any(keyword in line_lower for keyword in ['education', 'skills', 'certifications', 'projects', 'achievements']):
            if len(line_stripped) < 30:
                break
        
        if in_experience_section and line_stripped:
            if len(line_stripped) < 15:
                continue
            
            print(f"DEBUG - Original experience line: {line_stripped[:100]}")
            cleaned_line = clean_text_spacing(line_stripped)
            print(f"DEBUG - Cleaned experience line: {cleaned_line[:100]}")
            
            if cleaned_line and len(cleaned_line) > 15:
                experiences.append(cleaned_line)
    
    if not experiences:
        for line in lines:
            line_stripped = line.strip()
            if re.search(r'\b(engineer|developer|manager|analyst|consultant|architect|designer|lead|senior|junior)\b', line_stripped, re.IGNORECASE):
                if 20 < len(line_stripped) < 200:
                    cleaned_line = clean_text_spacing(line_stripped)
                    if cleaned_line:
                        experiences.append(cleaned_line)
    
    print(f"DEBUG - Total experiences extracted: {len(experiences)}")
    return experiences[:5]

def extract_education(text: str) -> List[str]:
    education = []
    lines = text.split('\n')
    in_education_section = False
    
    for i, line in enumerate(lines):
        line_stripped = line.strip()
        line_lower = line_stripped.lower()
        
        if 'education' in line_lower and len(line_stripped) < 30:
            in_education_section = True
            continue
        
        if in_education_section and any(keyword in line_lower for keyword in ['certification', 'projects', 'achievements', 'skills', 'experience', 'languages', 'interests']):
            if len(line_stripped) < 30:
                break
        
        if in_education_section and line_stripped:
            if len(line_stripped) < 10:
                continue
            
            cleaned_line = clean_text_spacing(line_stripped)
            if cleaned_line and len(cleaned_line) > 10:
                education.append(cleaned_line)
    
    if not education:
        degree_patterns = [
            r'bachelor.*(?:science|arts|engineering|technology)',
            r'master.*(?:science|arts|engineering|technology|business)',
            r'phd|doctorate',
            r'b\.?s\.?|m\.?s\.?|b\.?tech|m\.?tech|mba',
        ]
        
        for line in lines:
            line_stripped = line.strip()
            line_lower = line_stripped.lower()
            for pattern in degree_patterns:
                if re.search(pattern, line_lower):
                    cleaned_line = clean_text_spacing(line_stripped)
                    if cleaned_line and 10 < len(cleaned_line) < 200:
                        education.append(cleaned_line)
                    break
    
    return list(set(education))[:3]

def clean_text_spacing(text: str) -> str:
    if not text:
        return ''
    return text.strip()

def calculate_match_score(resume_text: str, jd_text: str) -> Tuple[float, List[str], List[str]]:
    resume_skills = set([s.lower() for s in extract_skills(resume_text)])
    jd_skills = set([s.lower() for s in extract_skills(jd_text)])
    
    if not jd_skills:
        return 50.0, [], []
    
    matched_skills = resume_skills.intersection(jd_skills)
    missing_skills = jd_skills - resume_skills
    
    skill_match_ratio = len(matched_skills) / len(jd_skills) if jd_skills else 0
    
    experience_keywords = ['years', 'experience', 'led', 'managed', 'developed', 'built']
    experience_count = sum(1 for keyword in experience_keywords if keyword in resume_text.lower())
    experience_score = min(experience_count / 10, 0.3)
    
    total_score = (skill_match_ratio * 0.7 + experience_score) * 100
    total_score = min(max(total_score, 0), 100)
    
    strengths = [s.title() for s in matched_skills]
    gaps = [s.title() for s in missing_skills]
    
    return round(total_score, 1), strengths, gaps
