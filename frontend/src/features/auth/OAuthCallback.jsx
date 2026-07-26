import { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthStore } from "../../store/authStore";
import { useCartStore } from "../../store/cartStore";
import { FaShoppingBag } from "react-icons/fa";

const OAuthCallback = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const user = useAuthStore(state => state.user);
    const fetchUser = useAuthStore(state => state.fetchUser);
    const mergeCart = useCartStore(state => state.mergeCart);
    const ran = useRef(false);

    const [stage, setStage] = useState("verifying"); // "verifying" | "done" | "error"


    useEffect(() => {

        // if (user) {
        //     navigate("/", { replace: true });   // already logged in, seedha redirect
        //     return;
        // }

        if (ran.current) return;
        ran.current = true;

        const flowActive = sessionStorage.getItem("oauth_flow_active");
        sessionStorage.removeItem("oauth_flow_active");

        if (!flowActive) {
            navigate("/login", { replace: true });
            return;
        }

        const error = params.get("error");
        const isNewParam = params.get("is_new");

        if (!error && isNewParam === null) {
            navigate("/login", { replace: true });
            return;
        }

        if (error) {
            setStage("error");
            toast.error(error);
            setTimeout(() => navigate("/login", { replace: true }), 900);
            return;
        }

        const isNew = isNewParam === "1";

        (async () => {
            try {
                mergeCart();
                await fetchUser();
                setStage("done");

                const redirectPath = sessionStorage.getItem("post_login_redirect") || "/";
                sessionStorage.removeItem("post_login_redirect");

                toast.success(isNew ? "Account created successfully" : "Login successfully");
                setTimeout(() => navigate(redirectPath, { replace: true }), 500);
            } catch (err) {
                setStage("error");
                toast.error("Login failed. Please try again.");
                setTimeout(() => navigate("/login", { replace: true }), 900);
            }
        })();
    }, [params]);

    return (
        <div
            className="min-h-[calc(100vh-70px)] w-full flex items-center justify-center px-4"
            style={{ '--accent': '#2F5FDE', '--ink': '#14151A', '--muted': '#8B8578', '--line': '#DEDAD1' }}
        >
            <div className="flex flex-col items-center gap-6 login-animate">

                <span className="w-11 h-11 rounded-full bg-(--ink) flex items-center justify-center text-white">
                    <FaShoppingBag className="text-base" />
                </span>

                <div className="relative h-16 w-16 flex items-center justify-center">
                    {stage === "verifying" && (
                        <div className="h-16 w-16 rounded-full border-[3px] border-(--line) border-t-(--accent) animate-spin" />
                    )}
                    {stage === "done" && (
                        <div className="h-16 w-16 rounded-full bg-(--accent)/10 flex items-center justify-center scale-in">
                            <svg viewBox="0 0 24 24" className="h-8 w-8 text-(--accent)" fill="none">
                                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="checkmark-path" />
                            </svg>
                        </div>
                    )}
                    {stage === "error" && (
                        <div className="h-16 w-16 rounded-full bg-red-50 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" className="h-7 w-7 text-red-500" fill="none">
                                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                        </div>
                    )}
                </div>

                <div className="text-center">
                    <p className="login-display text-base font-semibold text-(--ink)">
                        {stage === "verifying" && "Signing you in"}
                        {stage === "done" && "You're in"}
                        {stage === "error" && "Something went wrong"}
                    </p>
                    <p className="login-body text-sm text-(--muted) mt-1">
                        {stage === "verifying" && "Just a moment while we confirm your account..."}
                        {stage === "done" && "Taking you to Shopix"}
                        {stage === "error" && "Redirecting you back to login..."}
                    </p>
                </div>

            </div>
        </div>
    );
};

export default OAuthCallback;