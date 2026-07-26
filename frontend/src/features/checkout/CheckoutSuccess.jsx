import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { formatPriceINR } from '../../utils/formatPriceINR';
import { formatDate } from '../../utils/formatDate';
import {
    FiCopy, FiCheck, FiShare2, FiChevronRight,
    FiHome, FiBriefcase, FiUser, FiInbox,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../api/axiosInstance';


const RecoCardSkeleton = () => (
    <div className="min-w-32.5 sm:min-w-37.5 bg-white border border-gray-100 rounded-lg p-3 animate-pulse">
        <div className="h-20 sm:h-24 bg-gray-100 rounded-md mb-3" />
        <div className="h-3 w-2/3 bg-gray-100 rounded mb-2" />
        <div className="h-2.5 w-1/2 bg-gray-100 rounded" />
    </div>
);

const CheckoutSuccess = () => {

    const [params] = useSearchParams();
    const navigate = useNavigate();

    const [orderData, setOrderData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [copied, setCopied] = useState(false);
    const [addressExpanded, setAddressExpanded] = useState(false);

    const [recommended, setRecommended] = useState([]);
    const [recoLoading, setRecoLoading] = useState(true);

    const fetchOrder = async () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setLoading(true);
        setError(null);
        try {
            const session_id = params.get("session_id");

            if (!session_id) {
                setError("Invalid request. No session ID found.");
                return;
            }

            const res = await api.post(`/orders/${session_id}/`, {});
            setOrderData(res.data.order);

        } catch (err) {
            console.error(err);
            setError("We couldn't fetch your order details right now, but your payment might be successful. Please check 'My Orders'.");
        } finally {
            setLoading(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const fetchRecommended = async (orderUid) => {
        if (!orderUid) return;
        setRecoLoading(true);
        try {
            const res = await api.get(`/orders/${orderUid}/recommended-products/`);
            setRecommended(res.data?.recommended_products || []);
        } catch (err) {
            console.error("Error fetching recommendations:", err);
        } finally {
            setRecoLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [params]);

    // Recommendations depend on the order actually being loaded first
    // (we need its uid to ask "recommend based on THIS order").
    useEffect(() => {
        if (orderData?.uid) fetchRecommended(orderData.uid);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [orderData?.uid]);

    const handleCopyOrderId = () => {
        if (!orderData?.uid) return;
        navigator.clipboard.writeText(orderData.uid);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const handleShare = async () => {
        const url = `${window.location.origin}/order_details/${orderData?.uid}`;
        const shareData = {
            title: 'My Shopix Order',
            text: `My order #${orderData?.uid} is confirmed!`,
            url,
        };
        if (navigator.share) {
            try { await navigator.share(shareData); } catch (e) { /* user cancelled — no-op */ }
        } else {
            navigator.clipboard.writeText(url);
            toast.success("Order link copied to clipboard");
        }
    };

    const getEstimatedDelivery = () => {
        if (orderData?.expected_delivery_date) {
            return formatDate(orderData.expected_delivery_date, { showDate: true, showWeekday: true });
        }
        if (orderData?.created_at) {
            const d = new Date(orderData.created_at);
            d.setDate(d.getDate() + 5);
            return formatDate(d.toISOString(), { showDate: true, showWeekday: true });
        }
        return null;
    };

    // ── Loading ──
    if (loading) {
        return (
            <div className='flex flex-col items-center justify-center min-h-[90vh] text-center px-4'>
                <div className="w-11 h-11 border-4 border-gray-200 border-t-green-500 rounded-full animate-spin mb-5" />
                <h2 className='text-base font-semibold text-gray-700 mb-1'>Verifying payment...</h2>
                <p className='text-sm text-gray-400'>Please don't close or refresh this window.</p>
            </div>
        );
    }

    // ── Error ──
    if (error) {
        return (
            <div className='min-h-[90vh] flex flex-col items-center justify-center gap-3 text-center px-4 py-16'>
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-2">
                    <svg className="w-7 h-7" viewBox="0 0 52 52" fill="none">
                        <path d="M16 16 L36 36 M36 16 L16 36" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                </div>
                <h2 className='text-gray-900 text-lg sm:text-xl font-bold'>Something went wrong</h2>
                <p className='text-gray-500 text-sm max-w-sm leading-relaxed'>{error}</p>
                <Button
                    variant="contained"
                    onClick={() => navigate('/profile/orders')}
                    className='rounded-full! mt-2 px-6! py-2.5! capitalize! shadow-none!'
                >
                    Go to My Orders
                </Button>
            </div>
        );
    }

    const AddressIcon = orderData?.address_type?.toLowerCase() === 'work' ? FiBriefcase : FiHome;
    const deliveryEstimate = getEstimatedDelivery();

    return (
        <div className='bg-primary-light min-h-screen w-full'>
            <div className='container px-3 md:px-4 py-4 md:py-6 mx-auto max-w-6xl'>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-start">

                    {/* LEFT: main column */}
                    <div className="lg:col-span-8 space-y-3 md:space-y-4">

                        {/* Hero card */}
                        <div className="bg-white rounded-md shadow-sm border border-gray-200 p-5 md:p-7">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h1 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                                        Thanks for shopping with us!
                                    </h1>
                                    {deliveryEstimate && (
                                        <p className="text-sm text-gray-600 mb-2">Delivery by {deliveryEstimate}</p>
                                    )}
                                    <button
                                        onClick={() => navigate(`/order_details/${orderData?.uid}`)}
                                        className="text-sm font-bold text-primary hover:underline"
                                    >
                                        Track &amp; manage order
                                    </button>
                                </div>

                                <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
                                    <div className="absolute inset-0 rounded-full bg-green-50" />
                                    <div className="absolute inset-[18%] rounded-full bg-green-500 flex items-center justify-center">
                                        <svg className="w-6 h-6 md:w-7 md:h-7" viewBox="0 0 52 52" fill="none">
                                            <path d="M14.1 27.2l7.1 7.2 16.7-16.8" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Order ID + Amount Paid */}
                            <div className="flex items-center gap-6 mt-5 pt-4 border-t border-gray-100">
                                <div>
                                    <p className="text-mobile-2 text-gray-400 font-semibold uppercase tracking-wide mb-1">Order ID</p>
                                    <div className="flex items-center gap-1.5">
                                        <p className="text-xs md:text-sm font-mono font-semibold text-gray-800 truncate max-w-40">{orderData?.uid}</p>
                                        <button onClick={handleCopyOrderId} aria-label="Copy order ID" className="shrink-0 text-gray-400 hover:text-gray-700 transition-colors">
                                            {copied ? <FiCheck className="text-green-500" size={13} /> : <FiCopy size={13} />}
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-mobile-2 text-gray-400 font-semibold uppercase tracking-wide mb-1">Amount Paid</p>
                                    <p className="text-xs md:text-sm font-bold text-gray-900">{formatPriceINR(orderData?.total_amount)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Delivery-by row */}
                        {deliveryEstimate && (
                            <div className="bg-white rounded-md shadow-sm border border-gray-200 px-5 md:px-7 py-4">
                                <p className="text-sm md:text-base font-bold text-gray-900">Delivery by {deliveryEstimate}</p>
                            </div>
                        )}

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() => navigate("/")}
                            sx={{
                                py: "14px",
                                borderRadius: 1,
                                mb: 2,
                            }}
                        >
                            Continue Shopping
                        </Button>

                        {/* Send Order Details */}
                        <button
                            onClick={handleShare}
                            className="w-full bg-white rounded-md shadow-sm border border-gray-200 px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                            <span className="flex items-center gap-2.5 text-sm text-primary font-medium" >
                                <FiShare2 size={16} /> Send Order Details
                            </span>
                            <FiChevronRight className="text-gray-400" size={18} />
                        </button>

                        {/* Recommendations */}
                        {(recoLoading || recommended.length > 0) && (
                            <div className="bg-white rounded-md shadow-sm border border-gray-200 px-4 md:px-6 py-4 md:py-5">
                                <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 md:mb-4">You might be interested in</h3>
                                <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hidden lg:scrollbar-thin">
                                    {recoLoading ? (
                                        Array.from({ length: 5 }).map((_, i) => <RecoCardSkeleton key={i} />)
                                    ) : (
                                        recommended.map((product) => {
                                            const img = product?.images?.find(i => i.is_main)?.image ?? product?.images?.[0]?.image;
                                            return (
                                                <Link
                                                    key={product.uid}
                                                    to={`/product/${product.product_slug}/?variant=${product.uid}`}
                                                    onClick={() => window.scrollTo(0, 0)}
                                                    className="min-w-32.5 sm:min-w-37.5 bg-white border border-gray-100 rounded-lg p-3 flex flex-col hover:shadow-md transition-shadow"
                                                >
                                                    <div className="relative h-20 sm:h-24 flex items-center justify-center mb-2 shrink-0">
                                                        {product?.discount_percent > 0 && (
                                                            <span className="absolute top-0 left-0 bg-green-600 text-white text-mobile-1 font-bold px-1.5 py-0.5 rounded">
                                                                {product.discount_percent}% OFF
                                                            </span>
                                                        )}
                                                        <img src={img} alt={product.product_name} loading="lazy" className="max-h-full max-w-full h-full w-full object-contain" />
                                                    </div>
                                                    <p className="text-mobile-2 text-gray-400 line-clamp-1">{product?.primary_category}</p>
                                                    <p className="text-xs font-medium text-gray-800 line-clamp-2 leading-snug mt-0.5 mb-1.5 min-h-[2.2em]">
                                                        {product?.product_name}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-auto">
                                                        <span className="text-sm font-bold text-gray-900">{formatPriceINR(product?.price)}</span>
                                                        {product?.mrp > 0 && product.mrp > product.price && (
                                                            <span className="text-mobile-2 text-gray-400 line-through">{formatPriceINR(product.mrp)}</span>
                                                        )}
                                                    </div>
                                                </Link>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        )}

                    </div>

                    {/* RIGHT: sidebar */}
                    <div className="lg:col-span-4 space-y-3 md:space-y-4">

                        <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4 md:p-5 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center shrink-0">
                                <FiInbox size={18} className='text-primary' />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-gray-900 mb-2">Why call? Just click!</p>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => navigate('/profile/orders')}
                                    className="rounded! normal-case! shadow-none! font-semibold! text-sm!"
                                >
                                    Go to My Orders
                                </Button>
                            </div>
                        </div>

                        <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4 md:p-5">
                            <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3">Delivery details</h3>

                            <button onClick={() => setAddressExpanded(v => !v)} className="w-full flex items-start gap-2.5 text-left mb-3 group">
                                <AddressIcon size={16} className="text-gray-500 mt-0.5 shrink-0" />
                                <p className={`text-xs md:text-sm text-gray-700 flex-1 ${addressExpanded ? '' : 'line-clamp-1'}`}>
                                    <span className="font-semibold text-gray-900">{orderData?.address_type || 'Home'}</span>{' '}
                                    {orderData?.address_line}{orderData?.landmark ? `, Near ${orderData.landmark}` : ''}, {orderData?.city}, {orderData?.state} - {orderData?.postal_code}
                                </p>
                                <FiChevronRight size={16} className={`text-gray-400 shrink-0 transition-transform ${addressExpanded ? 'rotate-90' : ''}`} />
                            </button>

                            <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
                                <FiUser size={15} className="text-gray-500 shrink-0" />
                                <p className="text-xs md:text-sm text-gray-700 flex-1">
                                    <span className="font-semibold text-gray-900">{orderData?.full_name}</span>
                                    {orderData?.phone ? `, ${orderData.phone}` : ''}
                                    {orderData?.alternate_phone ? `, ${orderData.alternate_phone}` : ''}
                                </p>
                                <FiChevronRight size={16} className="text-gray-400 shrink-0" />
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default CheckoutSuccess;