import axios from "axios";

const API_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
    baseURL: `${API_URL}/api`,
    withCredentials: true, // cookie automatically bhejega/receive karega
    headers: { "Content-Type": "application/json" },
});

let isRefreshing = false;
let queue = [];

const processQueue = (error) => {
    queue.forEach((prom) => (error ? prom.reject(error) : prom.resolve()));
    queue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Network error (server hi down hai / internet nahi hai)
        if (!error.response) {
            error.isNetworkError = true;
            return Promise.reject(error);
        }

        if (error.response.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    queue.push({ resolve, reject });
                }).then(() => api(originalRequest));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                await axios.post(
                    `${API_URL}/api/auth/token/refresh/`,
                    {},
                    { withCredentials: true }
                );
                processQueue(null);
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError);
                refreshError.isAuthError = true;
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api;