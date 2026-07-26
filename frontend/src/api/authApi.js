// src/api/authApi.js
import api from "./axiosInstance";

export const sendOtp = (email) => api.post("/auth/send-otp/", { email });

export const verifyOtp = (email, otp) => api.post("/auth/verify-otp/", { email, otp });

export const logout = () => api.post("/auth/logout/");

export const fetchCurrentUser = () => api.get("/auth/profile/");

export const updateUser = (formData) => api.patch("/auth/profile/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
}); 