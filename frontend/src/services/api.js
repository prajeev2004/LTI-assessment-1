import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadDocuments = async (resumeFile, jdFile) => {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('job_description', jdFile);

  const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getAnalysis = async (resumeId) => {
  const response = await api.get(`/analysis/${resumeId}`);
  return response.data;
};

export const sendChatMessage = async (resumeId, question) => {
  const response = await api.post('/chat', {
    resume_id: resumeId,
    question: question,
  });
  return response.data;
};

export default api;
