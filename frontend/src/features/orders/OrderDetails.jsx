
import { ImSpinner3 } from "react-icons/im";
import React, { useEffect, useState } from 'react'

import { Button, Dialog, DialogContent, IconButton } from '@mui/material';
import {
    Payment as PaymentIcon,
    CheckCircle as CheckCircleIcon,
    Cancel as CancelIcon,
    Undo as UndoIcon,
    LocalShippingOutlined,
    ReceiptLong,
    ArrowBack,
    Home as HomeIcon,
    ChevronRight,
    ExpandMore,
    LocalOfferOutlined,
    Close as CloseIcon,
} from '@mui/icons-material';

import { Link, useParams, useNavigate } from 'react-router-dom';
import { FaUser, FaUndo, FaRegCommentDots } from 'react-icons/fa';
import { formatPriceINR } from '../../utils/formatPriceINR';
import Swal from 'sweetalert2';
import { createRoot } from "react-dom/client";
import Loading from "../../components/Loading";
import api from "../../api/axiosInstance";
import { formatDate } from "../../utils/formatDate";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { BsExclamationCircle } from "react-icons/bs";
import ConfirmDialog from "../../components/UI/ConfirmDialog";

const FALLBACK_IMG = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Cpath d='M28 38h44v28H28z' fill='%23e5e7eb'/%3E%3Ccircle cx='39' cy='47' r='4.5' fill='%23f3f4f6'/%3E%3Cpath d='M28 66l13-13 9 9 11-11 11 11v4H28z' fill='%23d1d5db'/%3E%3C/svg%3E";

const FK_BLUE = '#2874f0';
const FK_GREEN = '#26a541';
const COLLAPSED_COUNT = 1;


const STEP_COLORS = {
    green: FK_GREEN,
    red: '#ef4444',
    amber: '#f59e0b',
};

const getTimelineState = (status) => {
    if (status === 'On Hold') return 0;
    const order = ['Pending', 'Paid', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const idx = order.indexOf(status);
    if (idx <= 0) return -1;
    if (idx <= 2) return 0;
    if (idx === 3) return 1;
    if (idx === 4) return 2;
    return 3;
};

const TIMELINE_LABELS = ['Order Confirmed', 'Shipped', 'Out for Delivery', 'Delivery'];


const getRefundInfo = (order) => {
    const refund = order.refunds?.length ? order.refunds[order.refunds.length - 1] : null;
    const isRefundDone = refund?.status === 'completed' || order.refund_status === 'Completed';
    return {
        refund,
        isRefundDone,
        amount: refund?.amount || order.total_amount,
        date: refund?.completed_at || order.refunded_at,
        gatewayRefundId: refund?.gateway_refund_id,
    };
};



const TimelineStep = ({ label, isDone, isCurrent, isLast, color = 'green', subLines }) => {
    const filled = isDone;
    const c = STEP_COLORS[color] || FK_GREEN;
    return (
        <div className={`flex gap-3 md:gap-4 ${isCurrent ? 'bg-gray-50 rounded-md -mx-2 px-2 py-2.5 md:py-3' : 'py-2.5 md:py-3'}`}>
            <div className="flex flex-col items-center">
                <div
                    className="w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border-2"
                    style={{
                        backgroundColor: filled ? c : '#fff',
                        borderColor: filled ? c : '#d1d5db',
                    }}
                >
                    {filled && <CheckCircleIcon sx={{ fontSize: 14, color: '#fff' }} />}
                </div>
                {!isLast && (
                    <div
                        className="w-0.5 flex-1 my-0.5"
                        style={{ backgroundColor: filled ? c : '#e5e7eb', minHeight: '28px' }}
                    />
                )}
            </div>
            <div className={isLast ? '' : 'pb-1'}>
                <p className={`font-semibold text-sm md:text-base ${filled ? 'text-gray-900' : 'text-gray-400'}`}>
                    {label}
                </p>
                {subLines?.map((line, i) => (
                    <p key={i} className={`text-xs md:text-sm mt-0.5 ${filled ? 'text-gray-500' : 'text-gray-400'}`}>
                        {line}
                    </p>
                ))}
            </div>
        </div>
    );
};


const buildMainTrackerSteps = (order, isCancelled, isReturned, isFailed) => {
    const steps = [];

    if (isCancelled) {
        steps.push({
            label: 'Order Confirmed',
            isDone: true,
            subLines: [`Placed on ${formatDate(order.created_at, { showDate: true, formatStyle: 'full' })}`],
        });
        steps.push({
            label: isFailed ? 'Payment Failed' : 'Order Cancelled',
            isDone: true,
            color: 'red',
            subLines: isFailed
                ? ['Your payment could not be completed.']
                : [order.cancellation?.reason ? `Reason: ${order.cancellation.reason}` : 'Cancelled as per your request.'],
        });

        if (order.is_paid && !isFailed) {
            const { isRefundDone: refundDone, amount: refundAmount } = getRefundInfo(order);
            steps.push({
                label: 'Bank Processing',
                isDone: true,
                color: refundDone ? 'green' : 'amber',
            });
            steps.push({
                label: 'Refund Successful',
                isDone: refundDone,
                color: 'green',
                subLines: [refundDone
                    ? `${formatPriceINR(refundAmount)} refunded to your original payment method.`
                    : 'Usually takes 3-5 business days.'],
            });
        }
        return steps;
    }

    if (isReturned) {
        const { isRefundDone: refundDone, amount: refundAmount } = getRefundInfo(order);
        steps.push({ label: 'Order Confirmed', isDone: true });
        steps.push({
            label: 'Delivered',
            isDone: true,
            subLines: order.delivered_at ? [`Delivered on ${formatDate(order.delivered_at, { showDate: true, formatStyle: 'full' })}`] : undefined,
        });
        steps.push({
            label: 'Return Initiated',
            isDone: true,
            color: 'amber',
            subLines: [order.return_request?.reason ? `Reason: ${order.return_request.reason}` : 'Return requested for this item.'],
        });
        steps.push({
            label: refundDone ? 'Refund Successful' : 'Refund Processing',
            isDone: refundDone,
            color: refundDone ? 'green' : 'amber',
            subLines: [refundDone
                ? `${formatPriceINR(refundAmount)} refunded to your original payment method.`
                : 'Usually takes 3-5 business days.'],
        });
        return steps;
    }

    return steps;
};

const UpdateEvent = ({ text, time }) => (
    <div className="mb-2 last:mb-0">
        <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{text}</p>
        {time && <p className="text-mobile-2 text-gray-400 mt-0.5">{formatDate(time, { showDate: true, showTime: true, formatStyle: "full" })}</p>}
    </div>
);

const UpdateStep = ({ status, date, done, isCancel, isLast, courier, events }) => (
    <li className="relative pl-7 pb-6 last:pb-0">
        {!isLast && (
            <span
                className="absolute left-2.25 top-5 bottom-0 w-0.5"
                style={{ backgroundColor: done ? (isCancel ? '#ef4444' : FK_GREEN) : '#e5e7eb' }}
            />
        )}
        <span
            className="absolute left-0 top-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center"
            style={{ backgroundColor: done ? (isCancel ? '#ef4444' : FK_GREEN) : '#d1d5db' }}
        >
            {isCancel
                ? <CancelIcon sx={{ fontSize: 12, color: '#fff' }} />
                : <CheckCircleIcon sx={{ fontSize: 12, color: '#fff' }} />}
        </span>
        <div className="flex items-baseline gap-2 flex-wrap">
            <span className={`font-bold text-sm ${done ? 'text-gray-900' : 'text-gray-400'}`}>{status}</span>
            {date && <span className="text-mobile-2 text-gray-400">{formatDate(date, { showDate: true, showWeekday: true, formatStyle: "full" })}</span>}
        </div>
        {courier && (
            <span
                className="inline-flex items-center gap-1 bg-blue-50 text-xs font-semibold px-2 py-0.5 rounded-full mt-1.5 mb-1"
                style={{ color: FK_BLUE }}
            >
                <LocalShippingOutlined sx={{ fontSize: 13 }} /> {courier}
            </span>
        )}
        {events?.length > 0 && (
            <div className="mt-1.5">
                {events.map((ev, i) => <UpdateEvent key={i} text={ev.text} time={ev.time} />)}
            </div>
        )}
    </li>
);

const buildDetailedTimeline = (order, timelineIdx, isCancelled, isReturned, isFailed) => {
    const findHistory = (status) => order.status_history?.find(h => h.status === status);

    if (isCancelled) {
        const historyEvent = findHistory(isFailed ? 'Failed' : 'Cancelled');
        const when = historyEvent?.changed_at || order.cancelled_at || order.created_at;
        const cancelInfo = order.cancellation;

        const steps = [
            {
                status: isFailed ? 'Payment Failed' : 'Order Confirmed',
                date: order.created_at,
                done: true,
                events: [{ text: 'Your order has been placed.', time: order.created_at }],
            },
            {
                status: isFailed ? 'Payment Not Completed' : 'Cancelled',
                date: when,
                done: true,
                isCancel: true,
                events: [{
                    text: isFailed
                        ? 'Your payment could not be completed, so the order was not placed.'
                        : (cancelInfo?.reason
                            ? `Cancelled: ${cancelInfo.reason}`
                            : 'Your order was cancelled as per your request.'),
                    time: when,
                }],
            },
        ];

        // Same condition as the main tracker (buildMainTrackerSteps): only
        // show refund steps when the order was actually paid.
        if (order.is_paid && !isFailed) {
            const { refund, isRefundDone: refundDone, amount: refundAmount, date: refundDate } = getRefundInfo(order);

            steps.push({
                status: 'Bank Processing',
                date: when,
                done: true,
                events: [{ text: 'Your refund request has been sent to the bank.', time: when }],
            });
            steps.push({
                status: 'Refund Successful',
                date: refundDate,
                done: refundDone,
                events: [{
                    text: refundDone
                        ? `${formatPriceINR(refundAmount)} refunded to your ${order.payment_method || 'original payment method'}.`
                        : 'Refund is being processed by your bank. This usually takes 3-5 business days.',
                    time: refundDone ? refundDate : undefined,
                }],
            });
        }

        return steps;
    }

    if (isReturned) {
        const { refund, isRefundDone: refundDone, amount: refundAmount, date: refundDate } = getRefundInfo(order);
        const returnInfo = order.return_request;

        return [
            {
                status: 'Order Confirmed',
                date: order.created_at,
                done: true,
                events: [{ text: 'Your order has been placed.', time: order.created_at }],
            },
            {
                status: 'Delivered',
                date: order.delivered_at,
                done: true,
                events: [{ text: 'Your item has been delivered.', time: order.delivered_at }],
            },
            {
                status: 'Return Initiated',
                date: order.return_requested_at,
                done: true,
                events: [{
                    text: returnInfo?.reason
                        ? `Return requested: ${returnInfo.reason}`
                        : 'You requested a return for this item.',
                    time: order.return_requested_at,
                }],
            },
            {
                status: 'Refund',
                date: refundDate,
                done: refundDone,
                events: [{
                    text: refundDone
                        ? `${formatPriceINR(refundAmount)} refunded to your ${order.payment_method || 'original payment method'}.`
                        : 'Refund is being processed by your bank. This usually takes 3-5 business days.',
                    time: refundDone ? refundDate : undefined,
                }],
            },
        ];
    }

    return [
        {
            status: 'Order Confirmed',
            date: order.confirmed_at || order.created_at,
            done: timelineIdx >= 0,
            events: timelineIdx >= 0 ? [{
                text: findHistory('Paid')?.note || 'Your order has been placed.',
                time: order.confirmed_at || order.created_at,
            }] : [],
        },
        {
            status: 'Shipped',
            date: order.shipped_at,
            done: timelineIdx >= 1,
            courier: (timelineIdx >= 1 && order.tracking_number) ? `${order.courier_name || 'Courier'} · AWB ${order.tracking_number}` : undefined,
            events: timelineIdx >= 1 ? [{
                text: findHistory('Shipped')?.note || 'Your item has been shipped.',
                time: order.shipped_at,
            }] : [],
        },
        {
            status: 'Out for Delivery',
            date: order.out_for_delivery_at,
            done: timelineIdx >= 2,
            events: timelineIdx >= 2 ? [{
                text: findHistory('Out for Delivery')?.note || 'Your item is out for delivery.',
                time: order.out_for_delivery_at,
            }] : [],
        },
        {
            status: 'Delivered',
            date: order.delivered_at,
            done: timelineIdx >= 3,
            events: timelineIdx >= 3 ? [{
                text: findHistory('Delivered')?.note || 'Your item has been delivered.',
                time: order.delivered_at,
            }] : [],
        },
    ];
};

const UpdatesModal = ({ open, onClose, order, timelineIdx, isCancelled, isReturned, isFailed }) => {
    const steps = buildDetailedTimeline(order, timelineIdx, isCancelled, isReturned, isFailed);
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="xs"
            PaperProps={{ className: 'rounded-xl! overflow-hidden!' }}
        >
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div>
                    <h3 className="font-bold text-sm md:text-base text-gray-900">Order updates</h3>
                    <p className="text-mobile-2 text-gray-400 font-mono mt-0.5">#{order?.uid}</p>
                </div>
                <IconButton size="small" onClick={onClose} className="bg-gray-100!">
                    <CloseIcon sx={{ fontSize: 18 }} />
                </IconButton>
            </div>
            <DialogContent className="px-5! py-5! max-h-[65vh]">
                <ul className="list-none m-0 p-0">
                    {steps.map((step, i) => (
                        <UpdateStep key={step.status} {...step} isLast={i === steps.length - 1} />
                    ))}
                </ul>
            </DialogContent>
        </Dialog>
    );
};



const ProductCard = ({ product, sellerName }) => (
    <div className="flex items-start justify-between gap-4 px-4 md:px-6 py-4 md:py-5 border-b border-gray-100">
        <div>
            <Link to={`/product/${product.product_slug}`}
                className="font-medium text-gray-900 text-sm md:text-base leading-snug hover:text-blue-600 block">
                {product.product_name}
            </Link>
            {product?.attribute_values?.length > 0 && (
                <p className="text-gray-400 text-xs md:text-sm mt-1 capitalize">
                    {product.attribute_values.slice(0, 1).map(a => a.value).join(', ')}
                </p>
            )}
            <p className="text-gray-400 text-xs md:text-sm mt-1">Seller: <span className="text-gray-500">{sellerName}</span></p>
            <p className="text-gray-400 text-xs md:text-sm">Qty: {product.quantity}</p>
            <p className="font-bold text-gray-900 text-sm md:text-base mt-2">{formatPriceINR(product.price)}</p>
        </div>
        <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 bg-white border border-gray-100 rounded-md overflow-hidden relative">
            <img
                src={product.product_image?.replace("/upload/", "/upload/w_200/")}
                alt={product.product_name}
                onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMG; }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full! max-h-full!"
            />
        </div>
    </div>
);



const OrderDetails = () => {

    const [loading, setLoading] = useState(true)
    const [order, setOrder] = useState(null)
    const [pageError, setPageError] = useState(null)
    const { order_id } = useParams()
    const navigate = useNavigate()

    const [isCancelled, setIsCancelled] = useState(false)
    const [isReturned, setIsReturned] = useState(false)
    const [isFailed, setIsFailed] = useState(false)
    const [isHold, setIsHold] = useState(false)
    const [isProcessingAction, setIsProcessingAction] = useState(false)

    const [feesExpanded, setFeesExpanded] = useState(false)
    const [addressExpanded, setAddressExpanded] = useState(false)
    const [showUpdatesModal, setShowUpdatesModal] = useState(false)

    const [showCancelConfirm, setShowCancelConfirm] = useState(false)
    const [showReturnConfirm, setShowReturnConfirm] = useState(false)

    const [showMore, setShowMore] = useState(false);

    const fetchOrderDetails = async (order_id) => {
        setLoading(true)
        setPageError(null)
        try {
            const res = await api.get(`/orders/order_details/${order_id}/`);
            const orderData = res.data?.order;

            if (!orderData) {
                throw new Error('Order not found');
            }

            setOrder(orderData)
            console.log(orderData);


            const cancelledStates = ['Cancelled', 'Failed'];
            const returnedStates = ['Returned', 'Refunded'];

            setIsCancelled(cancelledStates.includes(orderData.status));
            setIsFailed(orderData.status === 'Failed');
            setIsReturned(returnedStates.includes(orderData.status));
            setIsHold(orderData.status === 'On Hold');
        } catch (e) {
            console.log(e)
            setPageError(e.response?.data?.error || 'We couldn\'t load this order. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchOrderDetails(order_id)
    }, [order_id])

    const showLoadingAlert = (titleText) => {
        Swal.fire({
            title: titleText,
            html: `<div id="react-loader"></div>`,
            showConfirmButton: false, allowOutsideClick: false, allowEscapeKey: false,
            didOpen: () => {
                const container = document.getElementById("react-loader");
                const root = createRoot(container);
                root.render(
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                        <ImSpinner3 size={40} style={{ animation: "spin 1s linear infinite", color: "#3b82f6" }} />
                        <p className="text-gray-600 font-medium mt-2">Please wait...</p>
                        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                    </div>
                );
            }
        });
    }

    const handleCancelOrder = async () => {
        setShowCancelConfirm(false);
        showLoadingAlert("Cancelling Order...");
        setIsProcessingAction(true);

        try {
            await api.post(`/orders/${order_id}/cancel/`, {})

            Swal.fire({
                toast: true, position: 'top-end', icon: "success",
                title: "Order Cancelled Successfully", timer: 2000, showConfirmButton: false
            })
            fetchOrderDetails(order_id);
        } catch (err) {
            console.log("Failed To Cancel Order : ", err)
            Swal.fire({ icon: 'error', title: 'Oops...', text: err.response?.data?.error || 'Something went wrong!' })
        } finally {
            setIsProcessingAction(false);
        }
    }

    const handleReturnOrder = async () => {
        setShowReturnConfirm(false);
        showLoadingAlert("Initiating Return...");
        setIsProcessingAction(true);

        try {
            await api.post(`/orders/${order_id}/return/`, {})

            Swal.fire({
                toast: true, position: 'top-end', icon: "success",
                title: "Return Initiated Successfully", timer: 2000, showConfirmButton: false
            })
            fetchOrderDetails(order_id);
        } catch (err) {
            console.log("Failed To Return Order : ", err)
            Swal.fire({ icon: 'error', title: 'Return Failed', text: err.response?.data?.error || 'Something went wrong!' })
        } finally {
            setIsProcessingAction(false);
        }
    }

    const handleDownloadInvoice = async () => {
        try {
            const response = await api.get(`/orders/invoice/${order_id}/`, {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const a = document.createElement('a');
            a.href = url;
            a.download = `Shopix_Invoice_${order_id}.pdf`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Download error:", err);
            Swal.fire({ icon: 'error', title: 'Download Failed', text: 'Could not download the invoice. Please try again.' })
        }
    };

    const totalMRP = order?.items?.reduce((total, item) => {
        const sellPrice = Number(item.price) || 0;
        const origPrice = Number(item.original_price);
        const effectiveMRP = origPrice > 0 ? origPrice : sellPrice;
        return total + (effectiveMRP * item.quantity);
    }, 0) || 0;

    const totalSellingPrice = order?.items?.reduce((total, item) => {
        const sellPrice = Number(item.price) || 0;
        return total + (sellPrice * item.quantity);
    }, 0) || 0;

    const mrpDiscount = totalMRP - totalSellingPrice;
    const shippingFee = Number(order?.shipping_cost) || 0;
    const invoiceDownloadStatus = ['Paid', 'On Hold', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered']

    if (loading) {
        return <div className="min-h-screen pt-20"><Loading size={50} /></div>
    }

    if (pageError || !order) {
        return (
            <div className="flex items-center justify-center py-16 px-4 min-h-screen">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                        Couldn't load this order
                    </h2>
                    <p className="text-sm md:text-base text-gray-500 mb-6 font-medium">
                        {pageError || 'Something went wrong.'}
                    </p>
                    <div className="flex items-center justify-center gap-3">
                        <Button onClick={() => navigate('/profile/orders')} variant="outlined" className="rounded-full! px-6! py-2.5!">
                            Back to Orders
                        </Button>
                        <Button onClick={() => fetchOrderDetails(order_id)} variant="contained" className="rounded-full! px-6! py-2.5!">
                            Try Again
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    const timelineIdx = getTimelineState(order.status);
    const showPayBanner = order.status === 'Pending' && !order.is_paid;
    const sellerName = order.seller_name || 'Shopix Retail';

    const hiddenCount = Math.max((order?.items?.length || 0) - COLLAPSED_COUNT, 0);
    const visibleProducts = showMore ? order?.items : order?.items?.slice(0, COLLAPSED_COUNT);

    const mainTrackerSteps = (isCancelled || isReturned)
        ? buildMainTrackerSteps(order, isCancelled, isReturned, isFailed)
        : null;

    // Refund summary box (shown for paid, cancelled/returned, non-failed
    // orders) reads from the same getRefundInfo() helper used by the
    // trackers above — one calculation, three consumers.
    const refundInfo = (order.is_paid && (isCancelled || isReturned) && !isFailed)
        ? getRefundInfo(order)
        : null;

    return (
        <div className='bg-primary-light min-h-screen w-full'>
            <div className='container px-3 md:px-4 py-4 md:py-6 mx-auto max-w-7xl'>

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-3 md:mb-4">
                    <Button startIcon={<ArrowBack />} onClick={() => navigate('/profile/orders')} size="small"
                        className="normal-case! text-gray-600! text-xs! md:text-sm!">
                        My Orders
                    </Button>
                    <span className="text-gray-400 text-xs md:text-sm">/</span>
                    <span className="text-gray-500 text-xs md:text-sm font-mono">#{order?.uid}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-start">

                    {/* LEFT: main card */}
                    <div className="lg:col-span-8 ">

                        {/* Refund summary box — only for paid orders that were cancelled/returned */}
                        {refundInfo && (
                            <div className="bg-white mb-4 p-4 md:p-5 rounded-md border border-gray-200">
                                <div className="flex flex-row items-center justify-between gap-4 pl-1 md:pl-2 font-semibold">
                                    <h1 className="text-zinc-800 text-sm md:text-base">
                                        Total Refund - <span>{formatPriceINR(refundInfo.amount)}</span>
                                    </h1>
                                    <BsExclamationCircle className="text-3xl md:text-4xl text-gray-400" />
                                </div>

                                <div className="p-3 md:p-4 mt-3 md:mt-4 bg-gray-50 rounded-md border border-gray-100">
                                    <div className="flex flex-wrap justify-between items-center gap-3">
                                        <div className="inline-flex items-center gap-2">
                                            <span className="flex items-center gap-1.5 text-gray-800 font-medium bg-white border border-gray-200 rounded px-2 py-1 text-xs">
                                                <PaymentIcon sx={{ fontSize: 14 }} />
                                                {order.payment_method || 'Online Payment'}
                                            </span>
                                            <span className="text-sm md:text-base text-zinc-800 font-medium">
                                                {formatPriceINR(refundInfo.amount)}
                                            </span>
                                        </div>
                                        <span className={`font-semibold text-sm ${refundInfo.isRefundDone ? 'text-green-500' : 'text-amber-500'}`}>
                                            {refundInfo.isRefundDone ? 'Completed' : 'Processing'}
                                        </span>
                                    </div>
                                    <p className="text-slate-500 mt-3 text-xs md:text-xs leading-relaxed">
                                        {refundInfo.isRefundDone ? (
                                            <>
                                                Refund was added to your {order.payment_method || 'original payment method'}
                                                {refundInfo.date ? ` on ${formatDate(refundInfo.date, { showDate: true, showTime: true, formatStyle: "full" })}` : ''}.
                                                {refundInfo.gatewayRefundId
                                                    ? <> If you can't see the refund in your bank statement (bank app/passbook), contact your bank and share refund reference number <span className="font-medium text-slate-700">{refundInfo.gatewayRefundId}</span> to track it.</>
                                                    : ' It may take 3-5 business days to reflect in your account.'
                                                }
                                            </>
                                        ) : (
                                            "Your refund has been initiated and is being processed by the bank. It usually takes 3-5 business days to reflect in your account."
                                        )}
                                    </p>
                                </div>
                            </div>
                        )}
                        {/* END REFUND BOX */}

                        <div className="bg-white rounded-md border border-gray-200 overflow-hidden">

                            {showPayBanner && (
                                <div className="flex items-center justify-between gap-3 bg-gray-50 border-b border-gray-200 px-4 md:px-6 py-3.5">
                                    <p className="text-xs md:text-sm text-gray-700 font-medium">Pay online for a smooth doorstep experience</p>
                                    <Button variant="outlined" size="small"
                                        style={{ color: FK_BLUE, borderColor: FK_BLUE }}
                                        className="normal-case! rounded! font-bold! shrink-0 whitespace-nowrap!">
                                        Pay {formatPriceINR(order.total_amount)}
                                    </Button>
                                </div>
                            )}

                            {visibleProducts?.map(product => (
                                <ProductCard key={product.product_id} product={product} sellerName={sellerName} />
                            ))}

                            {hiddenCount > 0 && (
                                <button
                                    onClick={() => setShowMore(v => !v)}
                                    className="w-full py-3.5 flex items-center justify-center gap-1.5 text-xs md:text-sm font-bold text-blue-600 hover:text-blue-700 hover:bg-gray-50 transition-colors border-b border-gray-100"
                                >
                                    {showMore ? (
                                        <>Show less <FiChevronUp className="text-sm" /></>
                                    ) : (
                                        <>Show {hiddenCount} more item{hiddenCount !== 1 ? 's' : ''} <FiChevronDown className="text-sm" /></>
                                    )}
                                </button>
                            )}

                            {/* Tracker — same TimelineStep component for every order state */}
                            <div className="px-4 md:px-6 py-4 md:py-6">
                                {(isCancelled || isReturned) ? (
                                    <>
                                        <div className="mb-3 md:mb-4">
                                            <h3 className={`text-base md:text-lg font-bold ${isCancelled ? 'text-red-600' : (order.refund_status === 'Completed' ? 'text-green-700' : 'text-orange-600')}`}>
                                                {isFailed ? 'Payment Failed' : isCancelled ? 'Order Cancelled' : (order.refund_status === 'Completed' ? 'Return & Refund Successful' : 'Return Initiated')}
                                            </h3>
                                            <p className="text-gray-500 text-xs md:text-sm mt-1 font-medium">
                                                {isFailed ? "Your payment session expired or was rejected by the bank."
                                                    : isCancelled ? "You have successfully cancelled this order."
                                                        : (order.refund_status === 'Completed' ? "Your item has been returned and the refund process is complete." : "You have requested a return. Our partner will pick it up soon.")}
                                            </p>
                                        </div>
                                        <div>
                                            {mainTrackerSteps.map((step, i) => (
                                                <TimelineStep
                                                    key={step.label}
                                                    {...step}
                                                    isCurrent={i === mainTrackerSteps.length - 1}
                                                    isLast={i === mainTrackerSteps.length - 1}
                                                />
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <div>
                                        <TimelineStep
                                            label={isHold ? 'On Hold (Reviewing)' : TIMELINE_LABELS[0]}
                                            isDone={timelineIdx >= 0}
                                            isCurrent={timelineIdx === 0}
                                            color={isHold ? 'amber' : 'green'}
                                            // subLines={timelineIdx >= 0 ? [`Your order has been placed., ${order.created_at}`] : ['Awaiting confirmation']}
                                            subLines={timelineIdx >= 0 ? [`Your order has been placed, ${formatDate(order.confirmed_at || order.created_at)}`] : ['Awaiting confirmation']}
                                        />
                                        <TimelineStep
                                            label={TIMELINE_LABELS[1]}
                                            isDone={timelineIdx >= 1}
                                            isCurrent={timelineIdx === 1}
                                            subLines={
                                                timelineIdx >= 1
                                                    ? (order.tracking_number ? [`${order.courier_name || 'Courier'} · AWB ${order.tracking_number}`] : undefined)
                                                    : (order.expected_delivery_date ? [`Expected by ${order.expected_delivery_date}`] : undefined)
                                            }
                                        />
                                        <TimelineStep
                                            label={TIMELINE_LABELS[2]}
                                            isDone={timelineIdx >= 2}
                                            isCurrent={timelineIdx === 2}
                                        />
                                        <TimelineStep
                                            label={TIMELINE_LABELS[3]}
                                            isDone={timelineIdx >= 3}
                                            isCurrent={timelineIdx === 3}
                                            isLast
                                            subLines={
                                                timelineIdx >= 3
                                                    ? [`Delivered on ${order.delivered_at || order.created_at}`]
                                                    : (order.expected_delivery_date ? [`Expected by ${order.expected_delivery_date}`] : undefined)
                                            }
                                        />
                                    </div>
                                )}

                                <button
                                    onClick={() => setShowUpdatesModal(true)}
                                    className="mt-3 inline-flex items-center gap-1 text-xs md:text-sm font-bold hover:underline"
                                    style={{ color: FK_BLUE }}
                                >
                                    See All Updates <ChevronRight sx={{ fontSize: 16 }} />
                                </button>
                            </div>

                            {!isCancelled && !isReturned && (
                                <p className="px-4 md:px-6 pb-4 md:pb-5 text-xs md:text-sm text-gray-400 border-t border-gray-100 pt-4">
                                    Delivery executive details will be available once the order is out for delivery.
                                </p>
                            )}

                            {/* Actions footer */}
                            <div className="flex items-center justify-center border-t border-gray-200">
                                {order.can_cancel ? (
                                    <button onClick={() => setShowCancelConfirm(true)} disabled={isProcessingAction}
                                        className="py-3.5 flex-1 md:py-4 text-xs md:text-sm font-bold text-gray-700 hover:bg-gray-50 border-r border-gray-200 disabled:opacity-50">
                                        Cancel
                                    </button>
                                ) : order.can_return ? (
                                    <button onClick={() => setShowReturnConfirm(true)} disabled={isProcessingAction}
                                        className="py-3.5 flex-1 md:py-4 text-xs md:text-sm font-bold text-gray-700 hover:bg-gray-50 border-r border-gray-200 flex items-center justify-center gap-1.5 disabled:opacity-50">
                                        <FaUndo className="text-xs" />
                                        Return {order.return_days_left != null && `(${order.return_days_left}d left)`}
                                    </button>
                                ) : order.status === 'Delivered' ? (
                                    <span className="py-3.5 flex-1 md:py-4 text-xs md:text-sm font-medium text-gray-400 border-r border-gray-200 flex items-center justify-center">
                                        Return window expired
                                    </span>
                                ) : invoiceDownloadStatus.includes(order.status) ? (
                                    <button onClick={handleDownloadInvoice}
                                        className="py-3.5 flex-1 md:py-4 text-xs md:text-sm font-bold text-gray-700 hover:bg-gray-50 border-r border-gray-200 flex items-center justify-center gap-1.5">
                                        <ReceiptLong sx={{ fontSize: 16 }} /> Invoice
                                    </button>
                                ) : (
                                    <></>
                                    // <span className="py-3.5 md:py-4 border-r border-gray-200" />
                                )}
                                <button className="py-3.5 flex-1 md:py-4 text-xs md:text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-gray-50"
                                    style={{ color: FK_BLUE }}>
                                    <FaRegCommentDots className="text-xs" /> Chat with us
                                </button>
                            </div>
                        </div>


                    </div>

                    {/* RIGHT: sidebar */}
                    <div className="lg:col-span-4 space-y-3 md:space-y-4">

                        {invoiceDownloadStatus.includes(order.status) && order?.items?.length <= 1 && (
                            <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
                                <button onClick={handleDownloadInvoice} className="flex items-center gap-2 text-sm font-bold" style={{ color: FK_BLUE }}>
                                    <ReceiptLong fontSize="small" /> Download Invoice
                                </button>
                            </div>
                        )}

                        {order.tracking_number && (
                            <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4">
                                <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    <LocalShippingOutlined fontSize="small" /> Tracking Details
                                </h3>
                                <p className="text-xs md:text-sm text-gray-600"><span className="font-medium text-gray-700">Courier:</span> {order.courier_name || 'Partner'}</p>
                                <p className="text-xs md:text-sm text-gray-600 mt-1"><span className="font-medium text-gray-700">Tracking ID:</span> {order.tracking_number}</p>
                            </div>
                        )}

                        {/* Delivery details */}
                        <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4 md:p-5">
                            <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 md:mb-4">Delivery details</h3>

                            <button onClick={() => setAddressExpanded(v => !v)} className="w-full flex items-start gap-2.5 text-left mb-4 group">
                                <HomeIcon sx={{ fontSize: 18 }} className="text-gray-500 mt-0.5 shrink-0" />
                                <p className={`text-xs md:text-sm text-gray-700 flex-1 ${addressExpanded ? '' : 'line-clamp-1'}`}>
                                    <span className="font-semibold text-gray-900">Home</span>{' '}
                                    {order?.address_line}{order?.landmark ? `, Near ${order.landmark}` : ''}, {order?.city}, {order?.state} - {order?.postal_code}
                                </p>
                                <ChevronRight sx={{ fontSize: 18 }} className={`text-gray-400 shrink-0 transition-transform ${addressExpanded ? 'rotate-90' : ''}`} />
                            </button>

                            <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
                                <FaUser className="text-gray-500 text-sm shrink-0" />
                                <p className="text-xs md:text-sm text-gray-700 flex-1">
                                    <span className="font-semibold text-gray-900">{order?.full_name}</span>{order?.phone ? `, ${order.phone}` : ''}
                                </p>
                            </div>
                        </div>

                        {/* Price details */}
                        <div className="bg-white rounded-md shadow-sm border border-gray-200 p-4 md:p-5">
                            <h3 className="text-sm md:text-base font-bold text-gray-900 mb-3 md:mb-4">Price details</h3>

                            <div className="space-y-2.5 text-xs md:text-sm">
                                <div className="flex justify-between text-gray-700">
                                    <span>Listing price</span>
                                    <span>{formatPriceINR(totalMRP)}</span>
                                </div>

                                {mrpDiscount > 0 && (
                                    <div className="flex justify-between text-gray-700">
                                        <span className="flex items-center gap-1">
                                            Special Discount <LocalOfferOutlined sx={{ fontSize: 13 }} className="text-gray-400" />
                                        </span>
                                        <span className="text-green-600 font-medium">- {formatPriceINR(mrpDiscount)}</span>
                                    </div>
                                )}

                                {order.coupon_used && (
                                    <div className="flex justify-between text-gray-700">
                                        <span>Coupon ({order.coupon_used})</span>
                                        <span className="text-green-600 font-medium">- {formatPriceINR(order.discount_amount ?? 0)}</span>
                                    </div>
                                )}

                                {shippingFee > 0 && (
                                    <div>
                                        <button onClick={() => setFeesExpanded(v => !v)} className="w-full flex justify-between items-center text-gray-700">
                                            <span className="flex items-center gap-1">
                                                Shipping fees
                                                <ExpandMore sx={{ fontSize: 16 }} className={`text-gray-400 transition-transform ${feesExpanded ? 'rotate-180' : ''}`} />
                                            </span>
                                            <span>{formatPriceINR(shippingFee)}</span>
                                        </button>
                                        {feesExpanded && (
                                            <div className="mt-1.5 pl-3 space-y-1 text-gray-400 text-xs">
                                                {shippingFee > 0 && <div className="flex justify-between"><span>Shipping fee</span><span>{formatPriceINR(shippingFee)}</span></div>}
                                                {/* {taxFee > 0 && <div className="flex justify-between"><span>Taxes</span><span>{formatPriceINR(taxFee)}</span></div>} */}
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="border-t border-dashed border-gray-300 my-1"></div>

                                <div className="flex justify-between items-center text-gray-900 font-bold text-sm md:text-base">
                                    <span>Total amount</span>
                                    <span>{formatPriceINR(order.total_amount)}</span>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-2">
                                    <span className="text-gray-700 font-medium">Paid By</span>
                                    <span className="flex items-center gap-1.5 text-gray-800 font-medium bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs">
                                        <PaymentIcon sx={{ fontSize: 14 }} />
                                        {order.is_paid || ['Paid', 'Delivered', 'Processing', 'Shipped', 'Out for Delivery'].includes(order.status)
                                            ? (order.payment_method || 'Online Payment')
                                            : isFailed ? 'Payment Failed' : 'Cash On Delivery'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <ConfirmDialog
                open={showCancelConfirm}
                variant="danger"
                title="Cancel order?"
                message="Are you sure you want to cancel this order?"
                confirmText="Yes, cancel it"
                cancelText="No, keep it"
                onConfirm={handleCancelOrder}
                onCancel={() => setShowCancelConfirm(false)}
            />

            <ConfirmDialog
                open={showReturnConfirm}
                variant="primary"
                title="Return order?"
                message="Are you sure you want to return this item? Our delivery partner will pick it up within 2-3 days."
                confirmText="Yes, return it"
                cancelText="Cancel"
                onConfirm={handleReturnOrder}
                onCancel={() => setShowReturnConfirm(false)}
            />

            <UpdatesModal
                open={showUpdatesModal}
                onClose={() => setShowUpdatesModal(false)}
                order={order}
                timelineIdx={timelineIdx}
                isCancelled={isCancelled}
                isReturned={isReturned}
                isFailed={isFailed}
            />
        </div>
    )
}

export default OrderDetails;