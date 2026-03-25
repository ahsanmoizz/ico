import axios from 'axios';

// Since this is a monorepo, backend typically runs on 3001
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Create a customized axios instance attached to the backend APIs
export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // In a real environment, you might ensure withCredentials is true
  // to pass HttpOnly cookies securely across domains/CORS
  withCredentials: true 
});

// Utility interceptor to append JWT if relying on localStorage instead of HttpOnly cookies
apiClient.interceptors.request.use((config) => {
  // We check window to avoid Next.js SSR crashes
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
