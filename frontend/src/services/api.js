import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://localhost:7162/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para ver todas las peticiones y respuestas en consola (útil para debug)
api.interceptors.request.use((config) => {
  console.log("➡️ Petición API:", config.method?.toUpperCase(), config.url, config.data || "");
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log("✅ Respuesta API:", response.data);
    return response;
  },
  (error) => {
    console.error("❌ Error API:", error.response ? error.response.data : error.message);
    return Promise.reject(error);
  }
);

export default api;
