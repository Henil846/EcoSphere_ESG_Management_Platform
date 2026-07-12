import axios from 'axios';

// Use relative /api so Vercel proxy forwards to Railway — no DNS issues
const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
