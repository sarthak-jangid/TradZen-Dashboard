export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://tradzen-backend.onrender.com"
).replace(/\/+$/, "");

export const FRONTEND_URL = (
  import.meta.env.VITE_FRONTEND_URL || "https://tradzen-frontend-1.onrender.com"
).replace(/\/+$/, "");
