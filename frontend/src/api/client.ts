import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

// токен берём напрямую из localStorage — это НЕ создаёт циклы
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});