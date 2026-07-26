


import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import API_BASE_URL from '../config/config.js';
import api from "../api/axiosInstance.js";
import { useAuthStore } from "../store/authStore.js";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    // const { user, authLoading } = useContext(AuthContext)
    const user = useAuthStore(state => state.user);
    const authLoading = useAuthStore(state => state.authLoading);

    // 🔧 FIX: `loadingAction` ek single string thi (jaise "add_123") — jab
    // koi bhi ek action chal raha ho, poora cart "isAnyActionRunning" se
    // disable ho jata tha, chahe wo action kisi aur item ka ho. Ab har item
    // ka apna independent loading state hai object me — sirf wahi button
    // disable hoga jispe actually action chal raha hai.
    const [actionLoading, setActionLoading] = useState({}); // { [itemId]: true }

    // 🔧 FIX: page-level actions (coupon apply/remove, clear cart) ke liye
    // alag flags — inka kisi specific cart item se lena-dena nahi hai
    const [applyingCoupon, setApplyingCoupon] = useState(false);
    const [removingCoupon, setRemovingCoupon] = useState(false);
    const [clearingCart, setClearingCart] = useState(false);

    // 🔧 FIX: initial load vs background refresh alag track hote hain —
    // background update pe poora skeleton loader nahi dikhega
    const [isCartLoading, setIsCartLoading] = useState(true);
    const [cartError, setCartError] = useState(null);

    const [couponCode, setCouponCode] = useState("")
    const [cart, setCart] = useState({ cart_items: [] });

    // const getHeaders = () => {
    //     const token = getAccess();
    //     const cartId = localStorage.getItem('cart_id');

    //     const headers = { 'Content-Type': 'application/json' };
    //     if (token) headers['Authorization'] = `Bearer ${token}`;
    //     else if (cartId) headers['X-Cart-ID'] = cartId;

    //     return headers;
    // };
    const getHeaders = () => {
        const cartId = localStorage.getItem('cart_id');
        const headers = { 'Content-Type': 'application/json' };
        if (cartId) headers['X-Cart-ID'] = cartId;
        return headers;
    };

    const setItemLoading = (id, value) => {
        setActionLoading(prev => {
            const next = { ...prev };
            if (value) next[id] = true;
            else delete next[id];
            return next;
        });
    };

    /* ── Fetch cart ── */
    // const fetchCart = useCallback(async (isBackgroundUpdate = false) => {
    //     if (!isBackgroundUpdate) {
    //         setIsCartLoading(true);
    //     }
    //     setCartError(null);

    //     try {
    //         const res = await axios.get(`${API_BASE_URL}/api/cart/`, { headers: getHeaders() });
    //         setCart(res.data.cart || { cart_items: [] });
    //     } catch (err) {
    //         console.error("fetchCart:", err);
    //         if (!isBackgroundUpdate) {
    //             setCartError("Couldn't load your cart.");
    //         } else {
    //             toast.error("Couldn't refresh your cart.");
    //         }
    //     } finally {
    //         if (!isBackgroundUpdate) {
    //             setIsCartLoading(false);
    //         }
    //     }
    // }, []);

    const fetchCart = useCallback(async (isBackgroundUpdate = false) => {
        if (!isBackgroundUpdate) {
            setIsCartLoading(true);
        }
        setCartError(null);

        try {
            const res = await api.get(`/cart/`, { headers: getHeaders() });
            setCart(res.data.cart || { cart_items: [] });
        } catch (err) {
            console.error("fetchCart:", err);
            if (!isBackgroundUpdate) {
                setCartError("Couldn't load your cart.");
            } else {
                toast.error("Couldn't refresh your cart.");
            }
        } finally {
            if (!isBackgroundUpdate) {
                setIsCartLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        if (!authLoading) {
            fetchCart();
        }
    }, [user, authLoading, fetchCart])

    const mergeCart = async () => {
        const cartId = localStorage.getItem("cart_id");
        if (cartId) {
            try {
                // const res = await axios.post(`${API_BASE_URL}/api/cart/merge-cart/`,
                //     { cart_id: cartId },
                //     { headers: { Authorization: `Bearer ${authToken}` } }
                // )
                await api.post('/cart/merge/', { cart_id: cartId });
                localStorage.removeItem("cart_id");
                // setCart(res.data.cart);
                await fetchCart();
            } catch (e) {
                console.error(e)
                fetchCart();
            }
        } else {
            fetchCart();
        }
    }

    /* ── addToCart ── */
    const addToCart = async (selectedVariant) => {
        const id = selectedVariant.uid;
        setItemLoading(id, true);

        try {
            const res = await axios.post(`${API_BASE_URL}/api/cart/add-to-cart/`,
                { variant_id: id },
                { headers: getHeaders() }
            )

            // const token = getAccess()
            const token = null;
            if (!token && res.data.cart.uid) {
                localStorage.setItem('cart_id', res.data.cart.uid)
            }

            setCart(res.data.cart)
            toast.success("Added to Cart")

        } catch (err) {
            toast.error(err.response?.data?.error || "Error In Add to Cart")
        } finally {
            setTimeout(() => {
                setItemLoading(id, false);
            }, 3000);
        }
    }

    /* ── removeFromCart ── */
    const removeFromCart = async (id) => {
        setItemLoading(id, true);

        try {
            const response = await axios.post(`${API_BASE_URL}/api/cart/remove-from-cart/`,
                { variant_id: id },
                { headers: getHeaders() }
            )
            setCart(response.data.cart)
        } catch (e) {
            toast.error(e.response?.data?.error || "Failed To Remove")
        } finally {
            setTimeout(() => {
                setItemLoading(id, false);
            }, 3000);
        }
    }

    /* ── updateQuantity (shared by increase/decrease) ── */
    const updateQuantity = async (id, action) => {
        setItemLoading(id, true);

        try {
            const response = await axios.post(`${API_BASE_URL}/api/cart/update-quantity/`,
                { variant_id: id, action },
                { headers: getHeaders() }
            )

            if (response.data?.success === false) {
                throw new Error(response.data?.error || "Failed to Update");
            }

            setCart(response.data.cart)

        } catch (e) {
            toast.error(e.response?.data?.error || e.message || "Failed to Update")
        } finally {
            // 🔧 FIX: pehle yahan setTimeout(3000) tha jo bina wajah button
            // ko 3 second tak disabled rakhta tha response aane ke baad bhi
            setTimeout(() => {
                setItemLoading(id, false);
            }, 3000);
        }
    }

    const increaseQuantity = async (id) => {
        // ⚠️ CONFIRM KARO: cart_items me variant id `item.product.uid` me
        // hai ya `item.variant_id` me — filhal dono try kar rahe hain
        const existing_item = cart?.cart_items?.find(
            item => (item?.product?.uid ?? item?.variant_id) === id
        );

        if (!existing_item) return;

        if (existing_item.quantity >= 5) {
            toast.error("Only 5 unit(s) allowed in each order")
            return;
        }

        await updateQuantity(id, "increase");
    }

    const decreaseQuantity = async (id) => {
        const existing_item = cart?.cart_items?.find(
            item => (item?.product?.uid ?? item?.variant_id) === id
        );

        if (!existing_item) return;

        if (existing_item.quantity <= 1) {
            return; // 1 se neeche jaana hai to removeFromCart use karo
        }

        await updateQuantity(id, "decrease");
    }

    /* ── clearCart (page-level action, per-item nahi) ── */
    const clearCart = async () => {
        setClearingCart(true);

        try {
            const res = await axios.get(`${API_BASE_URL}/api/cart/clear-cart/`, { headers: getHeaders() })

            // const token = getAccess()
            const token = null;
            if (!token && res.data.cart.uid) {
                localStorage.setItem('cart_id', res.data.cart.uid)
            }

            setCart(res.data.cart)

        } catch (e) {
            console.error(e)
            toast.error("Failed to Clear Cart")
        } finally {
            setClearingCart(false);
        }
    }

    /* ── applyCoupon ── */
    const applyCoupon = async (e) => {
        e.preventDefault()
        setApplyingCoupon(true);

        try {
            // const token = getAccess()
            const token = null;

            const response = await axios.post(`${API_BASE_URL}/api/cart/apply-coupon/`, {
                cart_id: cart?.uid,
                coupon_code: couponCode
            }, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            })

            if (response.data.success) {
                setCart(response.data.cart)
                setCouponCode("")
                toast.success("Coupon Applied.")
            } else {
                toast.error(response?.data?.error || "Failed to Apply Coupon")
            }

        } catch (e) {
            console.error(e);
            if (e.response?.status === 401) {
                toast.error("Please Login to Apply Coupon.")
                window.location.href = "/login";
            } else {
                toast.error(e.response?.data?.error || "Failed to Apply Coupon")
            }
        } finally {
            setApplyingCoupon(false);
        }
    }

    /* ── removeCoupon ── */
    const removeCoupon = async () => {
        setRemovingCoupon(true);

        try {
            // const token = getAccess()
            const token = null;

            const response = await axios.post(`${API_BASE_URL}/api/cart/remove-coupon/`, {
                cart_id: cart?.uid
            }, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            })

            setCart(response.data.cart)
            toast.success("Coupon Removed.")
        }
        catch (e) {
            toast.error(e.response?.data?.error || "Failed to Remove")
        }
        finally {
            setRemovingCoupon(false);
        }
    };

    const value = {
        cart, setCart,
        fetchCart,
        mergeCart,

        addToCart, removeFromCart,
        increaseQuantity, decreaseQuantity,
        clearCart,

        // 🔧 FIX: per-item loading — component `actionLoading[itemId]` se
        // check karega ki specific item ka button loading hai ya nahi
        actionLoading,

        // page-level loading flags
        applyingCoupon,
        removingCoupon,
        clearingCart,

        isCartLoading,
        cartError,

        couponCode, setCouponCode,
        applyCoupon, removeCoupon,
    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}