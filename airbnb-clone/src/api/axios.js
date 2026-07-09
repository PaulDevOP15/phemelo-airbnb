import axios from "axios";

const api = axios.create({
  baseURL: "https://phemelo-airbnb-api.onrender.com/api",
});

// Attach JWT token to authenticated API requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
