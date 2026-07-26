import { useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import { useContext } from "react";

// import { setTokens } from "../../auth.js";
import API_BASE_URL from "../../../config/config.js";
import { AuthContext } from "../../../context/AuthContext.jsx";
import { CartContext } from "../../../context/CartContext.jsx";

const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173"

const GoogleCallback = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const { fetchUser } = useContext(AuthContext);
    const { mergeCart } = useContext(CartContext);
    const ran = useRef(false); // avoid double-firing in React 18 StrictMode

    useEffect(() => {
        const code = params.get("code");
        if (!code || ran.current) return;
        ran.current = true;

        axios.post(`${API_BASE_URL}/api/auth/google/`, {
            code,
            redirect_uri: `${FRONTEND_URL}/auth/google/callback`,
        })
            .then(async (res) => {
                // setTokens(res.data.access, res.data.refresh);
                await mergeCart(res.data.access);
                await fetchUser();
                toast.success("Google login success");
                const redirectPath = sessionStorage.getItem("post_login_redirect") || "/";
                sessionStorage.removeItem("post_login_redirect");
                navigate(redirectPath, { replace: true });
            })
            .catch((err) => {
                toast.error(err.response?.data?.error || "Google login failed");
                navigate("/login", { replace: true });
            });
    }, [params]);

    return <p className="text-center mt-10">Signing you in with Google...</p>;
}

export default GoogleCallback;