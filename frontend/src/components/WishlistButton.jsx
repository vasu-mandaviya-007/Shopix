

import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { toggleWishlist, checkWishlist } from '../api/cartApi';
import { Checkbox } from '@mui/material';
import { Favorite, FavoriteBorder, FavoriteBorderRounded, FavoriteRounded } from '@mui/icons-material';

const WishlistButton = ({ productId }) => {

    const user = useAuthStore(state => state.user);

    const navigate = useNavigate();
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkStatus = async () => {

            if (!user) {
                setLoading(false);
                return;
            }

            try {
                const res = await checkWishlist(productId);
                setIsInWishlist(res.data.is_in_wishlist);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (productId) checkStatus();

    }, [productId, user]);

    const handleToggle = async (e) => {

        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            toast.info("Please login to save items");
            navigate('/login');
            return;
        }

        try {
            setLoading(true);
            const res = await toggleWishlist(productId);
            if (res.data.success) {
                setIsInWishlist(res.data.is_in_wishlist);
                toast.success(res.data.message);
            }
        } catch (err) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (

        <Checkbox
            disabled={loading}
            checked={isInWishlist}
            onChange={handleToggle}
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            icon={<FavoriteBorderRounded fontSize="small" />}
            checkedIcon={<FavoriteRounded fontSize="small" />}
            inputProps={{ "aria-label": "Add to wishlist" }}
            sx={{
                width: 40,
                height: 40,
                bgcolor: "rgba(255, 255, 255, 0.85)", 
                backdropFilter: "blur(2px)",
                aspectRatio: 1,
                color: "#555",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                "&:hover": {
                    bgcolor: "#fdfdfd",
                },
                "&.Mui-checked": {
                    color: "#e11d48",
                },
                "&.Mui-disabled": {
                    backgroundColor: "#fafafa",
                    color: "#bbb"
                }
            }}
        />
        // <button
        //     onClick={handleToggle}
        //     className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-white ring-1 ring-slate-200 text-slate-600 hover:text-primary-600 hover:ring-primary-200 shadow-sm hover:shadow transition-all cursor-pointer"
        //     aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        // >
        //     {!isInWishlist ? (
        //         <svg width="18" height="18" viewBox="0 0 24 24" fill="#ef4444" xmlns="http://www.w3.org/2000/svg">
        //             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        //         </svg>
        //     ) : (
        //         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        //             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        //         </svg>
        //     )}
        // </button>
        // <Checkbox
        //     checked={isInWishlist}
        //     onChange={handleToggle}
        //     icon={<FavoriteBorder />}
        //     checkedIcon={<Favorite sx={{ color: "#ef4444" }} />}
        //     aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        // />
        // />
    );
};

export default WishlistButton;



