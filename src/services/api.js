import axios from "axios";

const api = axios.create({
  // VITE_API_URL kalau diisi; kalau tidak, backend online untuk build produksi
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://terraplant-be.vercel.app/api"
      : "http://localhost:8001/api"),
});

// interceptoprs setiap request jadi semua request bakal bawa token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;