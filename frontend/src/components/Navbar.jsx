import { BsArrowRight } from "react-icons/bs";
import { IconButton, Button } from "@mui/material";
import { HeartIcon, ShoppingCartIcon } from "lucide-react";
import React, { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { Link, useNavigate, NavLink } from "react-router-dom";

import logo from "../assets/logo.png";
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
    const [searchFocused, setSearchFocused] = useState(false);

    const cart = useCartStore((state) => state.cart);
    const user = useAuthStore((state) => state.user);
    const authLoading = useAuthStore((state) => state.authLoading);
    const navigate = useNavigate();

    const cartCount = cart?.cart_items?.length || 0;

    const handleSearchChange = (e) => setSearch(e.target.value);

    const handleSearch = (e) => {
        e.preventDefault();
        const query = search.trim();
        if (query) navigate(`/products?q=${encodeURIComponent(query)}`);
    };

    return (

        <header className="sticky top-0 z-50 font-['Inter',sans-serif]">

            <nav className="relative border px-3 sm:px-4 lg:px-12 border-black/6 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-14px_rgba(20,20,31,0.18)]">

                <div className="flex justify-between items-center gap-2 lg:gap-4 px-3 lg:px-6 py-2 lg:py-3">

                    <Link to="/" className="flex items-center shrink-0 transition-transform duration-200 lg:hover:scale-[1.03]">
                        <img src={logo} className="h-7 lg:h-9.5 w-auto" alt="Buyzo Logo" />
                    </Link>

                    <div className="flex-1 min-w-0 lg:max-w-md lg:mx-6">

                        <form onSubmit={handleSearch} className="w-full">
                            <div
                                className={`relative flex items-center rounded-full bg-[#F5F4F9] transition-all duration-200 lg:border
                                ${searchFocused ? "lg:border-primary-400 lg:ring-4 lg:ring-primary-100 lg:bg-white" : "lg:border-transparent"}`}
                            >
                                <IoSearchSharp className="ml-3 lg:ml-4 text-[#14141F]/40 text-base shrink-0" />
                                <input
                                    type="text"
                                    name="q"
                                    placeholder="Search products, brands..."
                                    className="w-full bg-transparent text-sm text-[#14141F] placeholder:text-[#14141F]/35 focus:outline-none pl-2 pr-3 py-2 lg:px-3 lg:py-2.5"
                                    value={search}
                                    onChange={handleSearchChange}
                                    onFocus={() => setSearchFocused(true)}
                                    onBlur={() => setSearchFocused(false)}
                                />
                                <button
                                    type="submit"
                                    aria-label="Search"
                                    className="hidden lg:flex mr-1.5 cursor-pointer items-center justify-center h-8 w-8 aspect-square rounded-full text-[#14141F]/50 hover:text-white hover:bg-primary-400 transition-colors duration-200"
                                >
                                    <BsArrowRight className="text-base" />
                                </button>
                            </div>
                        </form>

                    </div>

                    <div className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
                        <NavLink to="/" end className={navLinkClass}>
                            <FaHome size={14} /> Home
                        </NavLink>
                        <NavLink to="/products/" className={navLinkClass}>
                            <FaShop size={14} /> Shop
                        </NavLink>
                        {user && (
                            <NavLink to="/profile/orders" className={navLinkClass}>
                                <MdOutlineLocalShipping size={15} /> Orders
                            </NavLink>
                        )}
                    </div>

                    {/* structural divider — separates "browsing" from "account" actions */}
                    <div className="hidden lg:block h-6 w-px bg-black/8 shrink-0" />

                    <div className="hidden lg:flex items-center gap-1 shrink-0">
                        <IconButton
                            onClick={() => navigate("/wishlist")}
                            size="small"
                            className={"hover:bg-primary/10!"}
                            aria-label="Wishlist"
                        >
                            <HeartIcon size={19} className="text-[#14141F]/70" />
                        </IconButton>

                        <IconButton
                            onClick={() => navigate("/cart")}
                            size="small"
                            className={"relative hover:bg-primary/10!"}
                            aria-label="Cart"
                        >
                            <ShoppingCartIcon size={19} className="text-[#14141F]/70" />
                            {cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 text-mobile-1 font-bold flex items-center justify-center rounded-full min-w-4.5 h-4.5 px-0.75 bg-[#FF4D3D] text-white border-2 border-white leading-none animate-[pop_0.25s_ease-out]">
                                    {cartCount}
                                </span>
                            )}
                        </IconButton>

                        {user ? (
                            <button
                                onClick={() => navigate("/profile")}
                                className="relative group cursor-pointer overflow-hidden rounded-full shrink-0 ml-1.5 ring-2 ring-transparent hover:ring-primary/30 transition-all duration-200"
                                aria-label="Go to profile"
                            >
                                <img src={user?.profile_pic || default_avatar} className="h-9 w-9 object-cover rounded-full" alt="Profile" />
                                <span className="absolute border -skew-x-30 -translate-x-10 group-hover:translate-x-10 duration-500 w-4 h-12 z-10 bg-white/40 -top-2 left-2" />
                            </button>
                        ) : authLoading ? (
                            <div className="h-9 w-9 rounded-full bg-black/5 animate-pulse ml-1.5" />
                        ) : (
                            <Button
                                onClick={() => navigate("/login")}
                                variant="contained"
                                className="rounded-full! shadow-none! capitalize! bg-[#14141F]! hover:bg-primary! text-sm! ml-1.5! px-5! transition-colors! duration-200!"
                            >
                                Login
                            </Button>
                        )}
                    </div>

                </div>

            </nav>

        </header>
    );
};

export default Navbar;