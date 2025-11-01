import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // your Spring Boot base URL
});

// Include token if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;