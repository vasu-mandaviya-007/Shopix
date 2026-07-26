

import { create } from 'zustand';
import api from '../api/axiosInstance';
import { cacheUser, clearCachedUser, getCachedUser, setLoggedInFlag } from '../context/auth';
import { logout as logoutApi, verifyOtp as verifyOtpApi } from '../api/authApi';

export const useAuthStore = create((set, get) => ({
    user: getCachedUser(),
    authLoading: true,
    hasCheckedAuth: false,

    fetchUser: async () => {
        set({ authLoading: true });
        try {
            const res = await api.get('/auth/profile/');
            set({ user: res.data });
            cacheUser(res.data);
        } catch (err) {
            const isNetworkIssue = err.isNetworkError || err.code === 'ERR_NETWORK' || !err.response;

            if (isNetworkIssue) {
                if (import.meta.env.DEV) console.log("Network issue — keeping existing session state.");
            } else if (err.response?.status === 401) {
                if (import.meta.env.DEV) console.log("Invalid session (401), clearing user...");
                set({ user: null });
                clearCachedUser();
            } else {
                if (import.meta.env.DEV) console.log(`Non-auth error (${err.response?.status}) — keeping session active.`);
            }
        } finally {
            set({ authLoading: false, hasCheckedAuth: true });
        }
    },

    verifyOtp: async (email, otp) => {
        const res = await verifyOtpApi(email, otp);   // backend call
        setLoggedInFlag();
        set({ user: res.data.user });                  // response me user data aana chahiye
        cacheUser(res.data.user);
        return res;   // taaki page toast message dikha sake response se
    },

    // Sirf state clear karta hai — navigate({ '/login' }) calling component karega,
    // kyunki Zustand store React tree ke bahar hai, useNavigate() yahan use nahi ho sakta
    logout: async () => {
        try {
            await logoutApi(); // backend hit + cookie clear
        } catch (err) {
            console.error("logout:", err);
        } finally {
            set({ user: null });
            clearCachedUser();
        }
    },
}));