import { ImSpinner3 } from "react-icons/im";
import React, { useMemo, useState } from 'react';
import { Button, TextField } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaArrowLeft, FaCcAmex, FaCcMastercard, FaCcVisa, FaGooglePay,
    FaHeadset, FaPaypal, FaShieldAlt, FaShoppingBag, FaShoppingCart,
    FaTag, FaTrash, FaTruck, FaUndo
} from 'react-icons/fa';
import { FaAngleRight, FaXmark } from 'react-icons/fa6';
import { RiDiscountPercentLine } from "react-icons/ri";
import { formatPriceINR } from "../../utils/formatPriceINR.js";
import ConfirmDialog from '../../components/UI/ConfirmDialog.jsx';
import { ArrowBigRightDash } from 'lucide-react';
import CartItem from "./components/CartItem.jsx";
import CartSkeleton from "./components/CartSkeleton.jsx";
import { useAuthStore } from "../../store/authStore.js";
import { useCartStore } from "../../store/cartStore.js";

const CartPage = () => {

    const user = useAuthStore((state) => state.user);

    const cart = useCartStore((state) => state.cart);
    const fetchCart = useCartStore((state) => state.fetchCart);
    const applyCoupon = useCartStore((state) => state.applyCoupon);
    const removeCoupon = useCartStore((state) => state.removeCoupon);
    const increaseQuantity = useCartStore((state) => state.increaseQuantity);
    const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const clearCart = useCartStore((state) => state.clearCart);
    const actionLoading = useCartStore((state) => state.actionLoading);
    const applyingCoupon = useCartStore((state) => state.applyingCoupon);
    const removingCoupon = useCartStore((state) => state.removingCoupon);
    const clearingCart = useCartStore((state) => state.clearingCart);
    const isCartLoading = useCartStore((state) => state.isCartLoading);
    const cartError = useCartStore((state) => state.cartError);
    const couponCode = useCartStore((state) => state.couponCode);
    const setCouponCode = useCartStore((state) => state.setCouponCode);
    const couponError = useCartStore((state) => state.couponError);

    const [open, setOpen] = useState(false);
    const [openClearCart, setOpenClearCart] = useState(false);
    const navigate = useNavigate();

    const cartItems = cart?.cart_items || [];
    const isCartEmpty = cartItems.length === 0;

    const reversedCartItems = useMemo(() => [...cartItems].reverse(), [cartItems]);

    const totalSavings = (cart?.discount_on_mrp || 0) + (cart?.discount_amount || 0);

    const handleCheckout = () => {
        if (!user) {
            navigate("/login", {
                state: { from: "/checkout/address" }
            });
        } else {
            navigate("/checkout/address");
        }
    };

    const handleApplyCoupon = (e) => {
        e.preventDefault();
        const trimmedCode = couponCode?.trim();
        if (!trimmedCode) return;
        applyCoupon(trimmedCode);
    };

    if (isCartLoading) {
        return (
            <CartSkeleton />
        )
    }

    if (cartError) {
        return (
            <div className="flex items-center justify-center py-10 md:py-15 px-4">
                <div className="max-w-md md:max-w-lg w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                        Something went wrong
                    </h2>
                    <p className="text-sm md:text-base text-gray-500 mb-6 font-medium">
                        {cartError}
                    </p>
                    <Button onClick={() => fetchCart()} variant='contained' className='rounded-full! px-6! py-2.5!'>
                        Try Again
                    </Button>
                </div>
            </div>
        )
    }

    if (isCartEmpty) {
        return (
            <div className="flex items-center justify-center py-10 md:py-15 px-4">
                <div className="max-w-md md:max-w-lg lg:max-w-2xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaShoppingCart className="text-5xl text-gray-300" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
                        Your cart is empty
                    </h2>
                    <p className="text-sm md:text-base text-gray-500 mb-8 font-medium">
                        Looks like you haven't added anything to your cart yet. Browse our categories and discover our best deals!
                    </p>
                    <Button onClick={() => navigate("/")} variant='contained' className='rounded-full! px-6! py-2.5!' startIcon={<FaShoppingBag />}>
                        Start Shopping
                    </Button>
                </div>
            </div>
        )
    }

    return (

        <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10 max-w-7xl">

            <nav className="hidden md:flex items-center space-x-2 text-xs md:text-sm text-gray-600 mb-5 md:mb-8">
                <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
                <FaAngleRight className='text-mobile-1 md:text-xs' />
                <span className="text-gray-400 font-medium">Shopping Cart</span>
            </nav>

            <div className="flex items-center justify-between mb-4 md:mb-6">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 tracking-tight">
                    Shopping Cart
                </h1>
                <div className="flex items-center space-x-2 text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full text-mobile-2 md:text-sm font-semibold">
                    <FaShoppingCart />
                    <span>
                        {cartItems.length || 0} {cartItems.length === 1 ? 'Item' : 'Items'}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-6 xl:gap-8 items-start">

                <ConfirmDialog
                    open={open}
                    title="Remove Coupon"
                    message="Are you sure you want to remove this applied coupon?"
                    confirmText="Remove"
                    loading={removingCoupon}
                    disabled={removingCoupon}
                    onConfirm={async () => {
                        await removeCoupon();
                        setOpen(false);
                    }}
                    onCancel={() => setOpen(false)}
                />

                <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6 shadow-sm border border-gray-100 rounded-lg bg-white overflow-hidden">

                    <div className="p-4 md:p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                            Cart Items
                        </h2>
                    </div>

                    <div className="divide-y divide-gray-100">

                        {reversedCartItems.map((item, key) => {

                            const itemId = item?.variant_id ?? item?.product?.uid;
                            const isItemBusy = !!actionLoading?.[itemId];

                            return <CartItem
                                key={itemId ?? key}
                                item={item}
                                isUpdating={isItemBusy}
                                increaseQuantity={increaseQuantity}
                                decreaseQuantity={decreaseQuantity}
                                removeFromCart={removeFromCart}
                            />

                        })}

                    </div>

                    <div className="p-4 md:p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center">
                        <Button onClick={() => navigate("/")} variant='text' startIcon={<FaArrowLeft className='text-sm!' />} className='capitalize! text-gray-600! font-semibold! w-full sm:w-auto hover:bg-white!'>
                            Continue Shopping
                        </Button>

                        <Button
                            onClick={()=> setOpenClearCart(true)}
                            variant='outlined'
                            color='error'
                            disabled={clearingCart}
                            // loading={clearingCart}
                            // loadingIndicator={<ImSpinner3 size={17} className="animate-spin" />}
                            startIcon={<FaTrash className='text-sm!' />}
                            className='capitalize! w-full sm:w-auto bg-white!'
                        >
                            Clear Cart
                        </Button>

                        <ConfirmDialog
                            open={openClearCart}
                            loading={clearingCart}
                            disabled={clearingCart} 
                            title="Clear Cart"
                            message="Are you sure you want to clear cart?"
                            confirmText="Clear All"
                            onConfirm={async () => {
                                await clearCart()
                                setOpenClearCart(false);
                            }}
                            onCancel={() => setOpenClearCart(false)}
                        />
                    </div>
                </div>

                <div className="sticky top-24 lg:col-span-1 flex flex-col gap-6">

                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 md:p-6">

                        <h3 className="text-base md:text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <FaTag className="text-blue-500" /> {cart?.coupon?.coupon_code ? "Applied Coupon" : "Apply Discount"}
                        </h3>

                        {!cart?.coupon?.coupon_code &&

                            <form onSubmit={handleApplyCoupon} noValidate>
                                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                                    <TextField
                                        label="Coupon Code"
                                        size="small"
                                        fullWidth
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        disabled={applyingCoupon}
                                        error={!!couponError}
                                        helperText={couponError || ' '}
                                        FormHelperTextProps={{ className: 'm-0! text-xs!' }}
                                    />
                                    <Button
                                        type='submit'
                                        variant='contained'
                                        startIcon={<RiDiscountPercentLine />}
                                        disabled={applyingCoupon || !couponCode?.trim()}
                                        loading={applyingCoupon}
                                        loadingIndicator={<ImSpinner3 size={18} className="animate-spin" />}
                                        className='shadow-none! sm:shrink-0 lg:w-full xl:w-auto self-start!'
                                    >
                                        Apply
                                    </Button>
                                </div>
                            </form>

                        }

                        {cart?.coupon?.coupon_code && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <div className="flex justify-between items-center bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-lg">
                                    <div className='flex items-center gap-2 font-bold text-sm'>
                                        <RiDiscountPercentLine size={18} />
                                        <span className="uppercase tracking-wide">{cart?.coupon?.coupon_code}</span>
                                    </div>
                                    <button
                                        onClick={() => setOpen(true)}
                                        disabled={removingCoupon}
                                        aria-label="Remove coupon"
                                        className="p-1 cursor-pointer hover:bg-green-100 rounded-full transition-colors text-red-500 disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        {removingCoupon ? <ImSpinner3 size={16} className="animate-spin" /> : <FaXmark size={16} />}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                            <h2 className="text-lg font-bold text-gray-800">
                                Order Summary
                            </h2>
                        </div>

                        <div className="p-5 md:p-6 text-sm font-medium text-gray-600 space-y-3.5">

                            <div className="flex justify-between items-center">
                                <span>Subtotal ({cartItems.length} items)</span>
                                <span className="text-gray-900 font-bold">{formatPriceINR(cart?.mrp_total ?? 0)}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span>Shipping</span>
                                <span className="text-gray-900 font-bold">
                                    {cart?.shipping_cost > 0 ? `+ ${formatPriceINR(cart?.shipping_cost)}` : <span className="text-green-600">FREE</span>}
                                </span>
                            </div>

                            {cart?.discount_on_mrp > 0 && (
                                <div className="flex justify-between items-center text-green-600">
                                    <span>Discount on MRP</span>
                                    <span className="font-bold">- {formatPriceINR(cart?.discount_on_mrp)}</span>
                                </div>
                            )}

                            {cart?.coupon?.discount_percentage > 0 && (
                                <div className="flex justify-between items-center text-green-600">
                                    <span>Coupon ({cart?.coupon?.discount_percentage}% OFF)</span>
                                    <span className="font-bold">- {formatPriceINR(cart?.discount_amount)}</span>
                                </div>
                            )}

                            <hr className="border-gray-100 my-4" />

                            <div className="flex justify-between items-center text-lg md:text-xl">
                                <span className="font-bold text-gray-900">Total</span>
                                <span className="font-extrabold text-blue-600">{formatPriceINR(cart?.total_price ?? 0)}</span>
                            </div>

                            {totalSavings > 0 && (
                                <p className="text-xs text-green-600 font-semibold text-right -mt-2">
                                    You're saving {formatPriceINR(totalSavings)} on this order
                                </p>
                            )}

                            <div className="pt-4">
                                <Button onClick={handleCheckout} variant='contained' color="primary" size="large" className='py-3.5! rounded-lg! shadow-md! font-bold! text-md!' endIcon={<ArrowBigRightDash />} fullWidth>
                                    Proceed to Checkout
                                </Button>
                            </div>

                            <div className="pt-6">
                                <p className="text-xs text-center text-gray-400 mb-3 font-semibold uppercase tracking-wider">
                                    Guaranteed Safe Checkout
                                </p>
                                <div className="flex justify-center items-center gap-3 text-2xl">
                                    <FaCcVisa className='text-[#1a1f71]' />
                                    <FaCcMastercard className='text-[#eb001b]' />
                                    <FaCcAmex className='text-[#2e77bc]' />
                                    <FaPaypal className='text-[#00457c]' />
                                    <FaGooglePay className='text-gray-600 text-3xl' />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-6 mt-2 border-t border-gray-100">
                                <div className="flex flex-col items-center text-center gap-1.5">
                                    <FaShieldAlt className="text-xl text-emerald-500" />
                                    <span className="text-mobile-1 text-gray-500 font-semibold uppercase tracking-wide">Secure Payment</span>
                                </div>
                                <div className="flex flex-col items-center text-center gap-1.5">
                                    <FaTruck className="text-xl text-blue-500" />
                                    <span className="text-mobile-1 text-gray-500 font-semibold uppercase tracking-wide">Free Shipping</span>
                                </div>
                                <div className="flex flex-col items-center text-center gap-1.5">
                                    <FaUndo className="text-xl text-purple-500" />
                                    <span className="text-mobile-1 text-gray-500 font-semibold uppercase tracking-wide">Easy Returns</span>
                                </div>
                                <div className="flex flex-col items-center text-center gap-1.5">
                                    <FaHeadset className="text-xl text-orange-500" />
                                    <span className="text-mobile-1 text-gray-500 font-semibold uppercase tracking-wide">24/7 Support</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default CartPage;