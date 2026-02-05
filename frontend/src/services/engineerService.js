import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/engineers';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create engineer
export const createEngineer = (data) => apiClient.post('/', data);

// Get all engineers
export const getAllEngineers = (page = 1, pageSize = 10) =>
  apiClient.get('/', { params: { page, pageSize } });

// Get engineer by ID
export const getEngineer = (id) => apiClient.get(`/${id}`);

// Update engineer
export const updateEngineer = (id, data) => apiClient.put(`/${id}`, data);

// Delete engineer
export const deleteEngineer = (id) => apiClient.delete(`/${id}`);

// Search engineers
export const searchEngineers = (query, filters = {}) =>
  apiClient.get('/search', { params: { q: query, ...filters } });

export default apiClient;
