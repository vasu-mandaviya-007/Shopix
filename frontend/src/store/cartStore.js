import { create } from 'zustand';
import { toast } from "react-toastify";
import {
    getCart,
    mergeCart as mergeCartApi,
    addToCart as addToCartApi,
    removeFromCart as removeFromCartApi,
    updateCartQuantity,
    clearCart as clearCartApi,
    applyCoupon as applyCouponApi,
    removeCoupon as removeCouponApi,
} from "../api/cartApi.js";

export const useCartStore = create((set, get) => ({
    cart: { cart_items: [] },
    isCartLoading: true,
    cartError: null,

    actionLoading: {},
    applyingCoupon: false,
    removingCoupon: false,
    clearingCart: false,
    couponCode: "",

    setCouponCode: (value) => set({ couponCode: value }),

    setItemLoading: (id, value) => set(state => {
        const next = { ...state.actionLoading };
        if (value) next[id] = true;
        else delete next[id];
        return { actionLoading: next };
    }),

    /* ── Fetch cart ── */
    fetchCart: async (isBackgroundUpdate = false) => {
        if (!isBackgroundUpdate) set({ isCartLoading: true });
        set({ cartError: null });

        try {
            const res = await getCart();
            set({ cart: res.data.cart || { cart_items: [] } });
        } catch (err) {
            console.error("fetchCart:", err);
            if (!isBackgroundUpdate) {
                set({ cartError: "Couldn't load your cart." });
            } else {
                toast.error("Couldn't refresh your cart.");
            }
        } finally {
            if (!isBackgroundUpdate) set({ isCartLoading: false });
        }
    },

    /* ── Merge guest cart into the logged-in user's cart ── */
    mergeCart: async () => {
        const cartId = localStorage.getItem("cart_id");
        const { fetchCart } = get();

        if (cartId) {
            try {
                set({ isCartLoading: true });
                await mergeCartApi(cartId);
                localStorage.removeItem("cart_id");
                await fetchCart();
            } catch (e) {
                console.error(e);
                fetchCart();
            }
        } else {
            fetchCart();
        }
    },

    /* ── addToCart ── */
    addToCart: async (selectedVariant) => {
        const id = selectedVariant.uid;
        get().setItemLoading(id, true);

        try {
            const res = await addToCartApi(id);

            if (res.data.cart?.uid) {
                localStorage.setItem('cart_id', res.data.cart.uid);
            }

            set({ cart: res.data.cart });
            toast.success("Added to Cart");
        } catch (err) {
            toast.error(err.response?.data?.error || "Error In Add to Cart");
        } finally {
            get().setItemLoading(id, false);
        }
    },

    /* ── removeFromCart ── */
    removeFromCart: async (id) => {
        get().setItemLoading(id, true);

        try {
            const response = await removeFromCartApi(id);
            set({ cart: response.data.cart });
        } catch (e) {
            toast.error(e.response?.data?.error || "Failed To Remove");
        } finally {
            get().setItemLoading(id, false);
        }
    },

    /* ── updateQuantity (shared by increase/decrease) ── */
    updateQuantity: async (id, action) => {
        get().setItemLoading(id, true);

        try {
            const response = await updateCartQuantity(id, action);

            if (response.data?.success === false) {
                throw new Error(response.data?.error || "Failed to Update");
            }

            set({ cart: response.data.cart });
        } catch (e) {
            toast.error(e.response?.data?.error || e.message || "Failed to Update");
        } finally {
            get().setItemLoading(id, false);
        }
    },

    increaseQuantity: async (id) => {
        const cart = get().cart;
        const existing_item = cart?.cart_items?.find(
            item => (item?.product?.uid ?? item?.variant_id) === id
        );

        if (!existing_item) return;

        if (existing_item.quantity >= 5) {
            toast.error("Only 5 unit(s) allowed in each order");
            return;
        }

        await get().updateQuantity(id, "increase");
    },

    decreaseQuantity: async (id) => {
        const cart = get().cart;
        const existing_item = cart?.cart_items?.find(
            item => (item?.product?.uid ?? item?.variant_id) === id
        );

        if (!existing_item) return;

        if (existing_item.quantity <= 1) return;

        await get().updateQuantity(id, "decrease");
    },

    /* ── clearCart ── */
    clearCart: async () => {
        set({ clearingCart: true });

        try {
            const res = await clearCartApi();

            if (res.data.cart?.uid) {
                localStorage.setItem('cart_id', res.data.cart.uid);
            }

            set({ cart: res.data.cart });
        } catch (e) {
            console.error(e);
            toast.error("Failed to Clear Cart");
        } finally {
            set({ clearingCart: false });
        }
    },

    /* ── applyCoupon ── */
    applyCoupon: async () => {

        set({ applyingCoupon: true });

        try {
            const response = await applyCouponApi(get().cart?.uid, get().couponCode);

            if (response.data.success) {
                set({ cart: response.data.cart, couponCode: "" });
                toast.success("Coupon Applied.");
            } else {
                toast.error(response?.data?.error || "Failed to Apply Coupon");
            }
        } catch (e) {
            console.error(e);
            if (e.response?.status === 401) {
                toast.error("Please Login to Apply Coupon.");
                window.location.href = "/login";
            } else {
                toast.error(e.response?.data?.error || "Failed to Apply Coupon");
            }
        } finally {
            set({ applyingCoupon: false });
        }
    },

    /* ── removeCoupon ── */
    removeCoupon: async () => {
        set({ removingCoupon: true });

        try {
            const response = await removeCouponApi(get().cart?.uid);
            set({ cart: response.data.cart });
            toast.success("Coupon Removed.");
        } catch (e) {
            toast.error(e.response?.data?.error || "Failed to Remove");
        } finally {
            set({ removingCoupon: false });
        }
    },
    
}));
