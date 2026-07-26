import { useEffect, useRef, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
// import { setTokens } from "../../auth.js";
// import API_BASE_URL from "../config/config.js";

import API_BASE_URL from "../../../config/config.js";
import { useAuthStore } from "../../../store/authStore.js";
import { useCartStore } from "../../../store/cartStore.js";
// import { AuthContext } from "../../../context/AuthContext.jsx";
// import { CartContext } from "../../../context/CartContext.jsx";

const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173"

const GithubCallback = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();


    // const { fetchUser } = useContext(AuthContext);
    // const { mergeCart } = useContext(CartContext);
    const fetchUser = useAuthStore(state=> state.fetchUser);
    const mergeCart = useCartStore(state=> state.mergeCart);

    const ran = useRef(false);

    useEffect(() => {
        const code = params.get("code");
        if (!code || ran.current) return;
        ran.current = true;

        axios.post(`${API_BASE_URL}/api/auth/github/`, {
            code,
            redirect_uri: `${FRONTEND_URL}/auth/github/callback`,
        })
            .then(async (res) => {
                // setTokens(res.data.access, res.data.refresh);
                await mergeCart(res.data.access);
                await fetchUser();
                toast.success("GitHub login success");
                const redirectPath = sessionStorage.getItem("post_login_redirect") || "/";
                sessionStorage.removeItem("post_login_redirect");
                navigate(redirectPath, { replace: true });
            })
            .catch((err) => {
                toast.error(err.response?.data?.error || "GitHub login failed");
                navigate("/login", { replace: true });
            });
    }, [params]);

    return <p className="text-center mt-10">Signing you in with GitHub...</p>;
}

export default GithubCallback;