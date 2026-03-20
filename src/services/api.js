import axios from 'axios';

const api = axios.create({ baseURL: 'https://your-api-url.com' });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logic for "Session Invalid / Logged in on another device"
      alert("Session expired. You may have logged in on another device.");
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;