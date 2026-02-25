import axios, { AxiosError } from "axios";
import { store } from "../store/store";
import { startLoading, stopLoading, setError } from "../store/app/appSlice";

export const api = axios.create({
  baseURL: "http://localhost:8000",
});

// request
api.interceptors.request.use((config) => {
  store.dispatch(startLoading());

  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// response
api.interceptors.response.use(
  (res) => {
    store.dispatch(stopLoading());
    return res;
  },
  (err: AxiosError) => {
    store.dispatch(stopLoading());

    // Читаем сообщение ошибки безопасно
    const data = err.response?.data as unknown;
    const msg =
      typeof (data as { detail?: unknown })?.detail === "string"
        ? (data as { detail: string }).detail
        : err.message;

    store.dispatch(setError(msg));
    return Promise.reject(err);
  }
);