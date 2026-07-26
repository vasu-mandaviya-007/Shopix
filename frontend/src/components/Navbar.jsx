
import { BsArrowRight } from "react-icons/bs";
import { IconButton, Button } from "@mui/material";
import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import React, { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { Link, useNavigate, NavLink } from "react-router-dom";

import logo from "../assets/shopix_logo.png";
import default_avatar from "../assets/default-avatar.png";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";
import { FaHome } from "react-icons/fa";
import { FaShop } from "react-icons/fa6";
import { MdOutlineLocalShipping } from "react-icons/md";

const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 text-sm font-medium transition-colors ${isActive
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-600"
    }`;

const Navbar = () => {

    const [search, setSearch] = useState("");

    const cart = useCartStore((state) => state.cart);
    const user = useAuthStore((state) => state.user);
    const authLoading = useAuthStore((state) => state.authLoading);
    const navigate = useNavigate();

    const handleSearchChange = (e) => setSearch(e.target.value);

    const handleSearch = (e) => {
        e.preventDefault();
        const query = search.trim();
        if (query) navigate(`/products?q=${encodeURIComponent(query)}`);
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">

            <div className="container mx-auto px-3 sm:px-4 lg:px-10">

                {/* ══════════ DESKTOP ROW — unchanged ══════════ */}
                <div className="hidden lg:flex justify-between items-center gap-3 py-4">

                    <Link to="/" className="flex items-center shrink-0">
                        <img src={logo} className="h-10 w-auto" alt="Shopix Logo" />
                    </Link>

                    <div className="flex-1 max-w-lg mx-8">
                        <form onSubmit={handleSearch} className="w-full">
                            <div className="relative">
                                <input
                                    type="text"
                                    name="q"
                                    placeholder="Search products..."
                                    className="w-full px-4 py-2 pl-10 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm text-sm"
                                    value={search}
                                    onChange={handleSearchChange}
                                />
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <IoSearchSharp className="text-gray-400 text-base" />
                                </div>
                                <button type="submit" className="absolute inset-y-0 right-0 pr-3 flex items-center" aria-label="Search">
                                    <BsArrowRight className="text-gray-600 hover:text-blue-600 transition-colors text-lg" />
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="flex items-center gap-6 xl:gap-8 shrink-0">
                        <NavLink to="/" end className={navLinkClass}>
                            <FaHome size={16} /> Home
                        </NavLink>
                        <NavLink to="/products/" className={navLinkClass}>
                            <FaShop size={16} /> Shop
                        </NavLink>
                        {user && (
                            <NavLink to="/profile/orders" className={navLinkClass}>
                                <MdOutlineLocalShipping size={17} /> Orders
                            </NavLink>
                        )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                        <IconButton onClick={() => navigate("/wishlist")} size="small" className="hover:bg-gray-100!" aria-label="Wishlist">
                            <HeartIcon size={20} className="text-gray-700" />
                        </IconButton>

                        <IconButton onClick={() => navigate("/cart")} size="small" className="relative hover:bg-gray-100!" aria-label="Cart">
                            <ShoppingCartIcon size={20} className="text-gray-700" />
                            {cart?.cart_items?.length > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 text-mobile-1 font-bold flex items-center justify-center rounded-full w-5 h-5 bg-red-500 text-white border-2 border-white leading-none">
                                    {cart.cart_items.length}
                                </span>
                            )}
                        </IconButton>

                        {user ? (
                            <button onClick={() => navigate("/profile")} className="relative group cursor-pointer overflow-hidden rounded-full shrink-0 ml-1" aria-label="Go to profile">
                                <img src={user?.profile_pic || default_avatar} className="h-9 w-9 object-cover rounded-full" alt="Profile" />
                                <span className="absolute border -skew-x-30 -translate-x-10 group-hover:translate-x-10 duration-500 w-4 h-12 z-10 bg-gray-200/40 -top-2 left-2" />
                            </button>
                        ) : authLoading ? (
                            <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
                        ) : (
                            <Button onClick={() => navigate("/login")} variant="contained" className="rounded-full! shadow-none! capitalize! bg-gray-900! hover:bg-gray-800! text-sm! ml-1">
                                Login
                            </Button>
                        )}
                    </div>

                </div>

                {/* ══════════ MOBILE ROW — Flipkart style: logo + full-width grey search pill ══════════ */}
                <div className="flex lg:hidden items-center gap-2.5 py-2.5">

                    <Link to="/" className="flex items-center shrink-0">
                        <img src={logo} className="h-7 w-auto" alt="Shopix Logo" />
                    </Link>

                    <form onSubmit={handleSearch} className="flex-1 min-w-0">
                        <div className="relative">
                            <IoSearchSharp className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none" />
                            <input
                                type="text"
                                name="q"
                                placeholder="Search for products, brands..."
                                value={search}
                                onChange={handleSearchChange}
                                className="w-full bg-gray-100 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                            />
                        </div>
                    </form>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;

