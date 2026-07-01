import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

/**
 * Upload resume file using Axios client.
 * @param {File} file - PDF or DOCX file object
 * @returns {Promise<object>} - Response JSON containing ATS audit report
 */
export async function fn_analyze_resume(file, jobDescription = '') {
  const formData = new FormData();
  formData.append('file', file);
  
  if (jobDescription && jobDescription.trim()) {
    formData.append('job_description', jobDescription.trim());
  }

  const response = await apiClient.post('/api/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

/**
 * Check backend health status using Axios.
 * @returns {Promise<object>}
 */
export async function fn_check_health() {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    return { status: 'unreachable', gemini_configured: false };
  }
}
