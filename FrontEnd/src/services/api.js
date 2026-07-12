import axios from 'axios';

// FORCED LIVE URL FOR 5PM DEADLINE
const API_BASE_URL = 'https://ecosphereesgmanagementplatform-production.up.railway.app/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
