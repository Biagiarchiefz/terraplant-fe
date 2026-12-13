import axios from "axios";

const api = axios.create({
  // diisi lewat VITE_API_URL (.env lokal / pengaturan Vercel)
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8001/api",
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