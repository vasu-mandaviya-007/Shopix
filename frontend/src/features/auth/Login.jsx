import { ImSpinner3 } from "react-icons/im";
import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { FaShoppingBag } from 'react-icons/fa'
import { HiPencil } from 'react-icons/hi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import OAuthButtons from "./components/OAuthButtons.jsx";
import { sendOtp } from "../../api/authApi.js";
import { useAuthStore } from "../../store/authStore.js";
import { useCartStore } from "../../store/cartStore.js";
import { toast } from 'react-toastify'


import logo from "../../assets/shopix_logo.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { CustomOtpInput } from "./components/CustomOtpInput.jsx";

const RESEND_SECONDS = 30;
const APP_NAME = "Shopix";

const Login = () => {

    const verifyOtp = useAuthStore(state => state.verifyOtp);
    const mergeCart = useCartStore(state => state.mergeCart);

    const [googleLoading, setGoogleLoading] = useState(false);
    const [githubLoading, setGithubLoading] = useState(false);

    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [otpError, setOtpError] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0)

    const navigate = useNavigate()
    const location = useLocation();
    const redirectPath = location.state?.from || "/"

    useEffect(() => {
        if (resendCooldown <= 0) return;
        const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
        return () => clearTimeout(t);
    }, [resendCooldown]);

    const handleSendOtp = async (e) => {
        e?.preventDefault?.();
        if (!email) {
            toast.error("Please enter your email");
            return;
        }
        setLoading(true)
        try {
            const response = await sendOtp(email);
            toast.success(response.data?.message || "OTP sent to email")
            setStep(2)
            setOtp("")
            setResendCooldown(RESEND_SECONDS)
        } catch (err) {
            toast.error(err?.response?.data?.error || err?.message || "Failed to send OTP");
        } finally {
            setLoading(false)
        }
    }


    const handleOtpVerification = async (e) => {
        e?.preventDefault?.();
        if (otp.length < 6) {
            toast.error("Enter the 6-digit code");
            return;
        }
        setLoading(true)
        try {
            const response = await verifyOtp(email, otp);
            await mergeCart();
            toast.success(response.data?.message || "Login successful")
            navigate(redirectPath, { replace: true });
        } catch (err) {
            setOtpError(true);
            setOtp("");
            toast.error(err?.response?.data?.error || err?.message || "Verification failed");
        } finally {
            setLoading(false)
        }
    }

    const handleOtpChange = (val) => {
        setOtp(val);
        if (otpError) setOtpError(false);
    }

    const handleResend = () => {
        if (resendCooldown > 0) return;
        setOtpError(false);
        handleSendOtp();
    }

    const goBackToEmailStep = () => {
        setStep(1);
        setOtp("");
        setOtpError(false);
    }

    return (

        <div className="flex-1 w-full flex items-center justify-center bg-[#F9FAFB] px-4 py-6">

            <div className="w-full max-w-110 flex flex-col items-center">

                {/* ── Card ── */}
                <div className="login-animate w-full bg-white border border-[#E5E7EB] rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_40px_-15px_rgba(0,0,0,0.12)] overflow-hidden">

                    <div className="px-7 py-8 sm:px-9 sm:py-9">

                        {step === 1 && (

                            <div key="step1" className="login-animate flex flex-col items-center">
                                <div className="w-10 h-10 rounded-[10px] bg-[#131316] flex items-center justify-center text-white mb-4">
                                    <FaShoppingBag className="text-sm" />
                                </div>

                                <h1 className="login-body text-[20px] font-bold text-[#1F2124] tracking-tight text-center">
                                    Sign in to {APP_NAME}
                                </h1>
                                <p className="login-body text-sm text-[#6B7280] text-center mt-1 mb-6">
                                    Welcome back! Please sign in to continue.
                                </p>

                                <div className="w-full">
                                    <OAuthButtons
                                        mode="login"
                                        loading={loading}
                                        redirectPath={redirectPath}
                                        githubLoading={githubLoading}
                                        setGithubLoading={setGithubLoading}
                                        googleLoading={googleLoading}
                                        setGoogleLoading={setGoogleLoading}
                                    />
                                </div>

                                <div className="flex items-center gap-3 w-full my-6">
                                    <div className="h-px flex-1 bg-[#E5E7EB]" />
                                    <span className="login-body text-xs text-[#6B7280]">or</span>
                                    <div className="h-px flex-1 bg-[#E5E7EB]" />
                                </div>

                                <form onSubmit={handleSendOtp} className="w-full">

                                    <label
                                        htmlFor="email"
                                        className={`login-body block text-xs font-medium text-[#1F2124] mb-1.5 ${loading || googleLoading || githubLoading ? "opacity-50 cursor-not-allowed pointer-events-none" : ""} `}
                                    >
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        required
                                        id="email"
                                        disabled={loading || googleLoading || githubLoading}
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="clerk-input mb-6"
                                        placeholder="Enter your email address"
                                    />

                                    <Button
                                        type="submit"
                                        fullWidth
                                        endIcon={<FaArrowRightLong className="text-sm!" />}
                                        disabled={loading || googleLoading || githubLoading}
                                        loading={loading}
                                        loadingIndicator={<ImSpinner3 size={16} className="animate-spin" />}
                                        variant="contained"
                                        disableElevation
                                        sx={{
                                            backgroundColor: '#2F3037',
                                            '&:hover': { backgroundColor: '#131316' },
                                            borderRadius: '10px',
                                            paddingY: '10px',
                                            fontWeight: 600,
                                            textTransform: 'none',
                                            fontSize: '0.8rem',
                                        }}
                                    >
                                        Continue
                                    </Button>

                                </form>

                            </div>

                        )}

                        {step === 2 && (

                            <div key="step2" className="login-animate flex py-2 flex-col items-center">

                                <div className="w-10 h-10 rounded-[10px] bg-[#131316] flex items-center justify-center text-white mb-4">
                                    <FaShoppingBag className="text-sm" />
                                </div>

                                <h1 className="login-body text-[20px] font-bold text-[#1F2124] tracking-tight text-center">
                                    Check your email
                                </h1>
                                <p className="login-body text-sm text-[#6B7280] text-center mt-1">
                                    to continue to {APP_NAME}
                                </p>
                                <button
                                    type="button"
                                    onClick={goBackToEmailStep}
                                    className="cursor-pointer login-body flex items-center gap-1.5 text-sm text-[color-mix(in_srgb,transparent,#212126_65%)] font-medium mb-7 mt-0.5 hover:underline"
                                >
                                    {email}
                                    <HiPencil className="text-[#6B7280] text-xs" />
                                </button>

                                <CustomOtpInput
                                    value={otp}
                                    onChange={handleOtpChange}
                                    length={6}
                                    disabled={loading}
                                    error={otpError}
                                />

                                <button
                                    type="button"
                                    onClick={handleResend}
                                    disabled={resendCooldown > 0}
                                    className="login-body text-sm mt-6 text-[#6B7280] disabled:cursor-not-allowed"
                                >
                                    {resendCooldown > 0
                                        ? <>Didn't receive a code? <span className="text-[#6B7280]">Resend ({resendCooldown})</span></>
                                        : <>Didn't receive a code? <span className="text-[#1F2124] font-medium hover:underline">Resend</span></>
                                    }
                                </button>

                                <Button
                                    onClick={handleOtpVerification}
                                    fullWidth
                                    loading={loading}
                                    loadingIndicator={<ImSpinner3 size={16} className="animate-spin" />}
                                    variant="contained"
                                    disableElevation
                                    sx={{
                                        backgroundColor: '#2F3037',
                                        '&:hover': { backgroundColor: '#131316' },
                                        borderRadius: '10px',
                                        paddingY: '10px',
                                        marginTop: '30px',
                                        fontWeight: 600,
                                        textTransform: 'none',
                                        fontSize: '0.8rem',
                                    }}
                                >
                                    Continue →
                                </Button>

                            </div>
                        )}
                    </div>

                    <div className="relative w-full px-7 sm:px-9 py-3.5 sm:py-5 border-t border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-center gap-1.5">
                        <div
                            className="absolute inset-0 pointer-events-none select-none mask-[linear-gradient(transparent_0%,black)] [background:repeating-linear-gradient(-45deg,color-mix(in_srgb,transparent,var(--clerk-color-warning,#F36B16)_7%),color-mix(in_srgb,transparent,var(--clerk-color-warning,#F36B16)_7%)_6px,color-mix(in_srgb,transparent,var(--clerk-color-warning,#F36B16)_11%)_6px,color-mix(in_srgb,transparent,var(--clerk-color-warning,#F36B16)_11%)_12px)]"
                        />
                        <span className="login-body flex gap-2 items-center z-1 text-xs">
                            <span className=" font-medium text-(--clerk-color-muted-foreground,color-mix(in_srgb,transparent,var(--clerk-color-foreground,#212126)_65%))">Secured by </span>
                            <Link to={"/"} className="font-semibold text-[#6B7280]">
                                <img src={logo} className="h-4 select-none" alt="" />
                            </Link>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;

