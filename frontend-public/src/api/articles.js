import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
});

export const fetchArticles = async () => {
  const response = await api.get("/api/articles");
  return response.data;
};

export const fetchArticle = async (id) => {
  const response = await api.get(`/api/articles/${id}`);
  return response.data;
};
