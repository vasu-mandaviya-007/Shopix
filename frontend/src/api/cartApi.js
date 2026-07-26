
import api from "./axiosInstance";


const cartHeaders = () => {
    const cartId = localStorage.getItem('cart_id');
    return cartId ? { 'X-Cart-ID': cartId } : {};
};

export const toggleWishlist = (variantId) => {
    return api.post("/cart/wishlist/", { variant_id: variantId });
}

export const removeFromWishlist = (variantId) => {
    return api.delete(`/cart/wishlist/${variantId}/`);
}

export const getWishlist = () => {
    return api.get("/cart/wishlist/");
}

export const moveToCart = (id) => {
    return api.post('/cart/move-to-cart/', { variant_id: id })
}

export const checkWishlist = (productId) => {
    return api.get(`/cart/wishlist/check/${productId}/`);
}

export const getCart = () => {
    return api.get("/cart/", { headers: cartHeaders() });
}

// NOTE: previously exported with no params and hit "/cart/merge/", but
// cartStore.js's own mergeCart posts { cart_id } to "/cart/merge-cart/" —
// keeping that endpoint since it's the one currently in use. Double check
// this matches your backend route if merge stops working.
export const mergeCart = (cartId) => {
    return api.post("/cart/merge-cart/", { cart_id: cartId });
}

export const addToCart = (variantId) => {
    return api.post('/cart/add-to-cart/', { variant_id: variantId }, { headers: cartHeaders() });
}

export const removeFromCart = (variantId) => {
    return api.post('/cart/remove-from-cart/', { variant_id: variantId }, { headers: cartHeaders() });
}

export const updateCartQuantity = (variantId, action) => {
    return api.post('/cart/update-quantity/', { variant_id: variantId, action }, { headers: cartHeaders() });
}

export const clearCart = () => {
    return api.get('/cart/clear-cart/', { headers: cartHeaders() });
}

export const applyCoupon = (cartId, couponCode) => {
    return api.post('/cart/apply-coupon/', { cart_id: cartId, coupon_code: couponCode });
}

export const removeCoupon = (cartId) => {
    return api.post('/cart/remove-coupon/', { cart_id: cartId });
}