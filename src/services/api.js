import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

// Backend server root, used to load uploaded profile pictures
export const FILE_BASE = API_URL.replace(/\/api\/v1$/, "");

const api = axios.create({
  baseURL: API_URL,
});

// Attach the JWT to every request when logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token is missing/expired, clear the session and go to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Reads a readable message out of an API error
export const errorMessage = (error, fallback) => {
  if (error.response && error.response.data) {
    const data = error.response.data;
    if (data.errors && data.errors.length > 0) {
      return data.errors.map((e) => e.message).join(", ");
    }
    if (data.message) return data.message;
  }
  return fallback;
};

// User services
export const signupUser = (data) => api.post("/user/signup", data);
export const loginUser = (data) => api.post("/user/login", data);

// Employee services
export const getEmployees = () => api.get("/emp/employees");
export const searchEmployees = (params) => api.get("/emp/employees/search", { params });
export const getEmployee = (id) => api.get(`/emp/employees/${id}`);
export const createEmployee = (formData) =>
  api.post("/emp/employees", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateEmployee = (id, formData) =>
  api.put(`/emp/employees/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteEmployee = (id) => api.delete("/emp/employees", { params: { eid: id } });

export default api;
