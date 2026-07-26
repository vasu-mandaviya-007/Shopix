
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { FaShop } from 'react-icons/fa6';
import { ShoppingCartIcon, HeartIcon } from 'lucide-react';
import default_avatar from '../assets/default-avatar.png';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import useIsDesktop from '../hooks/useIsDesktop';

const tabClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-0.5 flex-1 py-3 text-[10px] font-medium transition-colors ${isActive ? "text-primary-600" : "text-gray-500"
    }`;

const BottomNav = () => {

    const isDesktop = useIsDesktop();


    const cart = useCartStore((state) => state.cart);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();

    const cartCount = cart?.cart_items?.length || 0;

    // 1. Array for Mapping Standard Nav Items (Avoids duplication)
    const navItems = [
        { path: "/", label: "Home", icon: FaHome, end: true },
        { path: "/products", label: "Shop", icon: FaShop },
        { path: "/wishlist", label: "Wishlist", icon: HeartIcon }
    ];
    
    if (isDesktop) return null;

    return (
        // <nav
        //     className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 lg:hidden"
        //     style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        // >
        // BottomNav.jsx
        <nav
            className="sticky bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 lg:hidden"
        // style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
            <div className="flex items-stretch">

                {/* 2. Map Over Standard Items */}
                {navItems.map((item) => (
                    <NavLink key={item.path} to={item.path} end={item.end} className={tabClass}>
                        {({ isActive }) => (
                            <>
                                <item.icon size={19} className={isActive ? "text-primary-600" : "text-gray-500"} />
                                {item.label}
                            </>
                        )}
                    </NavLink>
                ))}

                {/* 3. Cart Link (Kept separate for Badge Logic) */}
                <NavLink to="/cart" className={tabClass}>
                    {({ isActive }) => (
                        <>
                            <div className="relative">
                                <ShoppingCartIcon size={19} className={isActive ? "text-primary-600" : "text-gray-500"} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1.5 -right-2 text-9px font-bold flex items-center justify-center rounded-full w-3.5 h-3.5 bg-red-500 text-white leading-none">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                            <span className="">Cart</span>
                        </>
                    )}
                </NavLink>

                {/* 4. Profile / Login Link (Kept separate for Auth & Image Logic) */}
                {user ? (
                    <NavLink to="/profile" className={tabClass}>
                        {({ isActive }) => (
                            <>
                                <img
                                    src={user?.profile_pic || default_avatar}
                                    className={`h-5 w-5 rounded-full object-cover ${isActive ? "ring-2 ring-primary-600" : ""}`}
                                    alt="Profile"
                                />
                                Profile
                            </>
                        )}
                    </NavLink>
                ) : (
                    <button
                        onClick={() => navigate("/login")}
                        className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1.5 text-mobile-1 font-medium text-gray-500"
                    >
                        <img src={default_avatar} className="h-5 w-5 rounded-full object-cover" alt="Login" />
                        Login
                    </button>
                )}

            </div>
        </nav>
    );
};

export default BottomNav;