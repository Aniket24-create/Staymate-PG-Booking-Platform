/**
 * Axios Instance
 * Pre-configured HTTP client for all backend API calls.
 * Automatically attaches JWT token to every request.
 */

import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// ── Request Interceptor: attach JWT token ─────────────────────────────────────
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("staymate_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: handle 401 globally ─────────────────────────────────
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("staymate_token");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default API;
