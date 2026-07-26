import { HiUserCircle } from "react-icons/hi";
import { FaPowerOff, FaRegAddressBook } from "react-icons/fa";
import { BsFillBoxSeamFill } from "react-icons/bs";
import { HiChevronRight } from "react-icons/hi2";
import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import default_avatar from "../../assets/default-avatar.png"
import Swal from "sweetalert2";
import { useAuthStore } from "../../store/authStore";
import { ImSpinner3 } from "react-icons/im";
import { toast } from "react-toastify";
import { useIsDesktop } from "../../hooks/useIsDesktop";

const ProfileDashboard = () => {

    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    const location = useLocation();
    const navigate = useNavigate();
    const isDesktop = useIsDesktop();

    const tabs = [
        { id: 1, icon: <HiUserCircle size={22} />, name: "Profile Information", to: isDesktop ? "/profile" : "/profile/info" },
        { id: 2, icon: <BsFillBoxSeamFill className="text-lg" />, name: "Orders", to: "/profile/orders" },
        { id: 3, icon: <FaRegAddressBook className="text-lg" />, name: "Addresses", to: "/profile/address" },
    ]

    const [loggingOut, setLoggingOut] = useState(false)

    const isMenuScreen = location.pathname === "/profile";
    const [mobileScreen, setMobileScreen] = useState(isMenuScreen ? "menu" : "content");

    useEffect(() => {
        setMobileScreen(isMenuScreen ? "menu" : "content");
    }, [location.pathname]);

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: 'Logout?',
            text: "Are you sure you want to logout?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Logout',
            cancelButtonText: 'Stay',
            confirmButtonColor: '#1e293b',
            cancelButtonColor: '#c1c1c2',
            customClass: {
                cancelButton: '!text-gray-700 !rounded-lg',
                popup: '!rounded-xl',
                confirmButton: '!rounded-lg',
            }
        });
        if (result.isConfirmed) {
            setLoggingOut(true);
            try {
                await logout();
                toast.success("Logged out successfully");
                navigate("/");
            } catch (err) {
                console.error("logout:", err);
            } finally {
                setLoggingOut(false);
            }
        }
    };

    const IdentityCard = ({ compact }) => (
        <div className={`bg-linear-to-br from-slate-800 to-slate-700 relative overflow-hidden ${compact ? "rounded-xl p-4" : "rounded-lg p-5"}`}>
            <div className='absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/5' />
            <div className='absolute top-2 right-6 w-12 h-12 rounded-full bg-white/5' />
            <div className='flex items-center gap-3 relative z-10'>
                <div className={`${compact ? "h-12 w-12" : "h-14 w-14"} rounded-full overflow-hidden border-2 border-white/20 shrink-0`}>
                    <img src={user?.profile_pic || default_avatar} className='w-full h-full object-cover' alt="profile" />
                </div>
                <div className='overflow-hidden'>
                    <p className='text-white/50 text-mobile-3 leading-4 uppercase tracking-widest font-medium'>Hello,</p>
                    <p className='text-white font-bold text-base sm:text-lg leading-tight truncate'>
                        {user?.first_name} {user?.last_name}
                    </p>
                    {compact && <p className='text-white/40 text-xs truncate'>{user?.email}</p>}
                </div>
            </div>
        </div>
    );

    // ══════════════════════════ DESKTOP ══════════════════════════
    if (isDesktop) {
        return (
            <div className='p-10 bg-gray-50'>
                <div className='max-w-7xl mx-auto flex gap-3 min-h-[80vh]'>

                    <div className='flex-1 flex flex-col max-w-xs'>
                        <div className='mb-2.5'>
                            <IdentityCard compact={false} />
                        </div>

                        <div className='shadow-sm border border-gray-100 rounded-lg bg-white p-2 flex-1 flex flex-col'>

                            <div className='space-y-1'>

                                {tabs.map((tab) => (

                                    <NavLink
                                        key={tab.id}
                                        to={tab.to}
                                        end
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-4 py-3.5 rounded-lg text-sm transition-colors ${isActive
                                                ? "bg-slate-100 text-slate-900 font-semibold"
                                                : "text-gray-600 font-medium hover:bg-gray-50"
                                            }`}
                                    >
                                        {tab.icon}
                                        <p>{tab.name}</p>
                                    </NavLink>

                                ))}

                            </div>

                            <div className='mt-auto pt-2 border-t border-gray-100'>
                                <button
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-lg text-sm font-medium ${loggingOut ? "bg-gray-100 text-gray-500 opacity-70 cursor-not-allowed" : "cursor-pointer text-red-500 hover:bg-red-50"} transition-colors`}
                                >
                                    {
                                        loggingOut
                                            ?
                                            <ImSpinner3 className="animate-spin text-lg" />
                                            :
                                            <FaPowerOff size={18} />
                                    }
                                    <p>Logout</p>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className='flex-3 shadow-sm border border-gray-100 rounded-lg bg-white w-full'>
                        <Outlet />
                    </div>

                </div>
            </div>
        );
    }

    // ══════════════════════════ MOBILE ══════════════════════════

    // Menu screen — the "home" of the mobile profile section
    if (mobileScreen === "menu") {
        return (
            <div className='flex-1 bg-gray-50 p-3'>
                <div className='mb-3'>
                    <IdentityCard compact={true} />
                </div>

                <div className='bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mb-3'>
                    {tabs.map((tab, i) => (
                        <NavLink
                            key={tab.id}
                            to={tab.to}
                            end
                            onClick={() => setMobileScreen("content")}
                            className={`flex items-center gap-3 px-4 py-3.5 active:bg-gray-100 transition-colors ${i !== tabs.length - 1 ? "border-b border-gray-100" : ""
                                }`}
                        >
                            <span className='h-9 w-9 rounded-lg bg-slate-50 text-slate-700 flex items-center justify-center shrink-0'>
                                {tab.icon}
                            </span>
                            <span className='flex-1 text-sm font-medium text-gray-800'>{tab.name}</span>
                            <HiChevronRight className='text-gray-300' size={18} />
                        </NavLink>
                    ))}
                </div>

                <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className='w-full bg-white rounded-xl border border-gray-100 shadow-sm flex items-center gap-3 px-4 py-3.5 text-red-500 active:bg-red-50 transition-colors'
                >
                    <span className='h-9 w-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0'>
                        <FaPowerOff size={15} />
                    </span>
                    <span className='text-sm font-medium'>Logout</span>
                </button>
            </div>
        );
    }


    return (
        <div className='bg-white flex flex-col flex-1'>
            <Outlet />
        </div>
    );
};

export default ProfileDashboard;