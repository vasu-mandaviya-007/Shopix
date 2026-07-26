



import { createContext, useEffect, useState, useCallback, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { cacheUser, clearCachedUser, getCachedUser } from "./auth";
import { logout } from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getCachedUser());
    const [authLoading, setAuthLoading] = useState(true);
    // const navigate = useNavigate();

    const fetchUser = useCallback(async () => {
        setAuthLoading(true);
        try {
            const res = await api.get("/auth/profile/");
            setUser(res.data);
            cacheUser(res.data);
        } catch (err) {
            if (err.isNetworkError) {
                console.log("Network issue — keeping existing session state.");
            } else if (err.isAuthError || err.response?.status === 401) {
                console.log("Invalid session, logging out...");
                setUser(null);
                clearCachedUser();
            } else {
                console.error("Fetch user failed:", err);
                setUser(null);
                clearCachedUser();
            }
        } finally {
            setAuthLoading(false);
        }
    }, []);

    // const handleLogout = async () => {
    //     try {
    //         await api.post("/auth/logout/");
    //     } catch (err) {
    //         console.error("Logout error:", err);
    //     } finally {
    //         setUser(null);
    //         navigate("/login");
    //     }
    // };

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout(); // AuthContext ka logout — backend hit karta hai, cookie clear karta hai, navigate bhi khud karta hai
            toast.success("Logged out successfully");
        } catch (err) {
            console.error("logout:", err);
        } finally {
            setLoading(false);
            closeMobileMenu();
        }
    };

    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    const value = {
        user,
        setUser,
        fetchUser,
        authLoading,
        isAuthenticated: !!user,
        setAuthLoading,
        logout: handleLogout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
    return ctx;
};


