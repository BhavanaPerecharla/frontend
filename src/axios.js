import axios from 'axios';

const api = axios.create({
  baseURL: '/', // Adjust if your backend is on a different port
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token.trim()}`;
  }
  return config;
});

export default api;
