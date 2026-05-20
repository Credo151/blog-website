import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
});

// Intercepteur pour ajouter le token Bearer
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Auth ──────────────────────────────────────
export const login = async (username, password) => {
  const response = await api.post("/api/login", { username, password });
  return response.data;
};

// ─── Articles CRUD ─────────────────────────────
export const fetchArticles = async () => {
  const response = await api.get("/api/articles");
  return response.data;
};

export const createArticle = async (data) => {
  const response = await api.post("/api/articles", data);
  return response.data;
};

export const updateArticle = async (id, data) => {
  const response = await api.put(`/api/articles/${id}`, data);
  return response.data;
};

export const deleteArticle = async (id) => {
  await api.delete(`/api/articles/${id}`);
};
