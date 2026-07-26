

// import React, { useState } from 'react';
// import { ChevronDown, CheckCircle2, XCircle, Truck, RotateCcw, Clock, Package } from 'lucide-react';
// import { formatPriceINR } from '../../../utils/formatPriceINR';
// import { Link } from 'react-router-dom';

// const statusConfig = (status) => {
//     switch (status?.toLowerCase()) {
//         case 'delivered':
//         case 'paid':
//             return { style: 'bg-green-50 text-green-700 border-green-200', icon: CheckCircle2, dot: 'bg-green-500' };
//         case 'cancelled':
//             return { style: 'bg-red-50 text-red-700 border-red-200', icon: XCircle, dot: 'bg-red-500' };
//         case 'shipped':
//         case 'out for delivery':
//             return { style: 'bg-blue-50 text-blue-700 border-blue-200', icon: Truck, dot: 'bg-blue-500' };
//         case 'returned':
//             return { style: 'bg-purple-50 text-purple-700 border-purple-200', icon: RotateCcw, dot: 'bg-purple-500' };
//         default:
//             return { style: 'bg-orange-50 text-orange-700 border-orange-200', icon: Clock, dot: 'bg-orange-500' };
//     }
// };

// const OrderCard = ({ order }) => {
//     const [isExpanded, setIsExpanded] = useState(false);
//     const { style, icon: StatusIcon, dot } = statusConfig(order.status);
//     const itemCount = order.items?.reduce((sum, i) => sum + (i.quantity || 1), 0) || 0;

//     return (
//         <div className="group border border-gray-100 rounded-lg mb-4 md:mb-6 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:shadow-gray-50 hover:border-gray-200 transition-all duration-300">

//             {/* --- HEADER SECTION --- */}
//             <div
//                 className="p-3.5 md:p-4 lg:p-5 flex flex-wrap lg:flex-nowrap justify-between items-center cursor-pointer hover:bg-gray-50/60 transition-colors"
//                 onClick={() => setIsExpanded(!isExpanded)}
//             >

//                 {/* Left: Order Info & Status */}
//                 <div className="flex flex-col gap-2.5 md:gap-3 w-full lg:w-auto mb-3 lg:mb-0">

//                     <div className="flex flex-wrap items-center gap-2 md:gap-4">
//                         <span className="flex items-center gap-1.5 font-semibold text-sm md:text-base text-gray-900">
//                             <Package size={15} className="text-gray-400" />
//                             Order&nbsp;
//                             <Link
//                                 to={`/order_details/${order.uid}`}
//                                 onClick={(e) => e.stopPropagation()}
//                                 className="text-blue-600 hover:text-blue-700 hover:underline underline-offset-2 transition-colors"
//                             >
//                                 #{order.uid}
//                             </Link>
//                         </span>
//                         <span className="hidden md:inline text-gray-200">|</span>
//                         <span className="text-gray-400 text-xs md:text-sm font-medium">
//                             {order.date || order.created_at?.split('T')[0]}
//                         </span>
//                     </div>

//                     <div className="flex flex-wrap items-center gap-3 md:gap-4">
//                         <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 md:px-3 md:py-1 rounded-full text-mobile-1 md:text-xs font-bold border ${style} uppercase tracking-wide`}>
//                             <StatusIcon size={12} strokeWidth={2.5} />
//                             {order.status}
//                         </span>

//                         <span className="text-gray-400 text-xs md:text-sm font-medium">
//                             {itemCount} item{itemCount !== 1 ? 's' : ''}
//                         </span>

//                         <Link
//                             to={`/order_details/${order.uid}`}
//                             className="text-green-600 text-xs md:text-sm font-semibold hover:text-green-700 hover:underline flex items-center gap-1"
//                             onClick={(e) => e.stopPropagation()}
//                         >
//                             Track order →
//                         </Link>
//                     </div>

//                 </div>

//                 {/* Center: Thumbnails (Desktop Only, stacked overlap style) */}
//                 {!isExpanded && (
//                     <div className="hidden lg:flex items-center -space-x-3">
//                         {order.items?.slice(0, 3).map((item, index) => (
//                             <div
//                                 key={index}
//                                 className="w-12 h-12 bg-white rounded-xl border-2 border-white ring-1 ring-gray-200 overflow-hidden relative p-1 shadow-sm transition-transform group-hover:translate-x-0"
//                                 style={{ zIndex: 3 - index }}
//                             >
//                                 <img
//                                     src={item.product_image?.replace("/upload/", "/upload/w_200/")}
//                                     alt="Product thumbnail"
//                                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[90%]! max-h-[90%]! object-contain"
//                                 />
//                             </div>
//                         ))}
//                         {order.items?.length > 3 && (
//                             <div className="w-12 h-12 bg-gray-100 rounded-xl border-2 border-white ring-1 ring-gray-200 flex items-center justify-center text-xs font-bold text-gray-500 relative z-0">
//                                 +{order.items.length - 3}
//                             </div>
//                         )}
//                     </div>
//                 )}

//                 {/* Right: Total Price & Toggle Icon */}
//                 <div className="flex items-center gap-4 md:gap-6 w-full lg:w-auto justify-between lg:justify-end mt-1 md:mt-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100">
//                     <div className="text-left lg:text-right">
//                         <div className="text-gray-400 text-mobile-1 md:text-xs font-bold uppercase tracking-wider mb-0.5">Total</div>
//                         <div className="font-bold text-base md:text-lg lg:text-xl text-gray-900">{formatPriceINR(order.total_amount)}</div>
//                     </div>
//                     <button
//                         className={`shrink-0 text-gray-400 hover:text-white hover:bg-slate-800 cursor-pointer bg-white border border-gray-200 hover:border-slate-800 rounded-full p-1.5 shadow-sm focus:outline-none transition-all duration-300 ${isExpanded ? 'rotate-180 bg-slate-800! text-white border-slate-800' : ''}`}
//                     >
//                         <ChevronDown size={18} />
//                     </button>
//                 </div>
//             </div>

//             {/* --- EXPANDED DETAILS SECTION --- */}
//             {/* CSS grid-rows trick: smooth height animation without a hardcoded max-height */}
//             <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
//                 <div className="min-h-0 overflow-hidden">
//                     <div className="p-3 md:p-4 lg:p-5 border-t border-gray-100 bg-gray-50/40">
//                         <div className="space-y-3 md:space-y-4">
//                             {order.items?.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="group/item border border-gray-100 rounded-xl p-3 md:p-4 flex flex-col md:flex-row gap-4 md:gap-5 bg-white hover:border-gray-200 hover:shadow-2xs transition-all"
//                                 >

//                                     {/* Product Image & Details */}
//                                     <div className="flex flex-1 gap-3 md:gap-4 items-start">
//                                         {/* Product Image */}
//                                         <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden relative p-1 md:p-2">
//                                             <img
//                                                 src={item.product_image?.replace("/upload/", "/upload/w_200/")}
//                                                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full! max-h-full! transition-transform duration-300 group-hover/item:scale-105"
//                                                 alt={item.product_name}
//                                             />
//                                         </div>

//                                         {/* Product Info */}
//                                         <div className="flex flex-col gap-1.5 md:gap-2">
//                                             <h3 className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base line-clamp-2">
//                                                 {item.product_name}
//                                             </h3>

//                                             <div className="flex flex-col gap-0.5 md:gap-1">
//                                                 {item.attribute_values?.map((attr, i) => (
//                                                     <div key={i} className="flex items-center gap-1.5 md:gap-2 text-mobile-1 md:text-sm lg:text-xs">
//                                                         <span className="text-gray-400 uppercase font-medium mt-0.5">
//                                                             {attr.attribute_name}:
//                                                         </span>
//                                                         <span className="font-medium text-gray-700">
//                                                             {attr.value}
//                                                         </span>
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Price Calculation */}
//                                     <div className="flex md:flex-col items-center justify-between md:items-end md:justify-center md:w-48 border-t md:border-t-0 border-gray-100 pt-2 md:pt-0 mt-2 md:mt-0">
//                                         <div className="text-gray-500 text-xs md:text-sm font-medium flex items-center gap-1">
//                                             {formatPriceINR(item.price)}
//                                             <span className="text-gray-300 text-mobile-1 md:text-xs mx-0.5">×</span>
//                                             <span className="bg-gray-100 text-gray-600 font-semibold px-1.5 py-0.5 rounded text-mobile-1 md:text-xs">
//                                                 {item.quantity}
//                                             </span>
//                                         </div>
//                                         <div className="font-bold text-sm md:text-lg text-gray-900 mt-0.5 md:mt-1">
//                                             {formatPriceINR(item.total_price || (item.price * item.quantity))}
//                                         </div>
//                                     </div>

//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default OrderCard;












// import React from 'react';
// import { CheckCircle2, XCircle, Truck, RotateCcw, Clock } from 'lucide-react';
// import { formatPriceINR } from '../../../utils/formatPriceINR';
// import { getStatusMessage } from '../../../utils/orderStatusMessage';
// import { Link } from 'react-router-dom';

// const statusConfig = (status) => {
//     switch (status?.toLowerCase()) {
//         case 'delivered':
//         case 'paid':
//             return { style: 'bg-green-50 text-green-700', icon: CheckCircle2 };
//         case 'cancelled':
//         case 'failed':
//             return { style: 'bg-red-50 text-red-700', icon: XCircle };
//         case 'shipped':
//         case 'out for delivery':
//             return { style: 'bg-blue-50 text-blue-700', icon: Truck };
//         case 'returned':
//         case 'refunded':
//             return { style: 'bg-purple-50 text-purple-700', icon: RotateCcw };
//         default:
//             return { style: 'bg-orange-50 text-orange-700', icon: Clock };
//     }
// };

// const OrderCard = ({ order }) => {
//     const { style, icon: StatusIcon } = statusConfig(order.status);
//     const { text: statusMessage } = getStatusMessage(order);
//     const items = order.items || [];
//     const primaryItem = items[0];
//     const extraCount = items.length - 1;
//     const itemCount = items.reduce((sum, i) => sum + (i.quantity || 1), 0);

//     return (
//         <Link
//             to={`/order_details/${order.uid}`}
//             className="group block border border-gray-100 rounded-2xl bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-gray-200 transition-all duration-300"
//         >
//             <div className="flex gap-3 sm:gap-4 p-3 sm:p-4">

//                 <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden">
//                     <img
//                         src={primaryItem?.product_image?.replace("/upload/", "/upload/w_200/")}
//                         alt={primaryItem?.product_name}
//                         className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[88%] max-h-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
//                     />
//                     {extraCount > 0 && (
//                         <div className="absolute bottom-0 right-0 bg-slate-900/85 text-white text-mobile-1 font-bold px-1.5 py-0.5 rounded-tl-lg">
//                             +{extraCount}
//                         </div>
//                     )}
//                 </div>

//                 <div className="flex-1 min-w-0 flex flex-col justify-between">
//                     <div>
//                         <h3 className="font-semibold text-sm sm:text-base text-gray-900 line-clamp-1">
//                             {primaryItem?.product_name}
//                             {extraCount > 0 && (
//                                 <span className="text-gray-400 font-normal"> + {extraCount} more item{extraCount !== 1 ? 's' : ''}</span>
//                             )}
//                         </h3>
//                         {/* Status-specific message replaces the generic order date */}
//                         <p className="text-xs text-gray-400 mt-0.5">
//                             {itemCount} item{itemCount !== 1 ? 's' : ''} · {statusMessage}
//                         </p>
//                     </div>

//                     <div className="flex items-center justify-between mt-2 sm:mt-0">
//                         <span className={`inline-flex items-center gap-1.5 text-mobile-2 sm:text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide ${style}`}>
//                             <StatusIcon size={12} strokeWidth={2.5} />
//                             {order.status}
//                         </span>
//                         <span className="font-bold text-sm sm:text-base text-gray-900">
//                             {formatPriceINR(order.total_amount)}
//                         </span>
//                     </div>
//                 </div>

//             </div>

//             <div className="px-3.5 sm:px-4 py-2 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between">
//                 <span className="text-mobile-2 text-gray-400 font-medium">
//                     Order #{order.uid}
//                 </span>
//                 <span className="text-mobile-2 font-semibold text-blue-600 group-hover:underline underline-offset-2">
//                     View details →
//                 </span>
//             </div>
//         </Link>
//     );
// };

// export default OrderCard;







// import React from 'react';
// import { CheckCircle2, XCircle, Truck, RotateCcw, Clock } from 'lucide-react';
// import { formatPriceINR } from '../../../utils/formatPriceINR';
// import { getStatusMessage } from '../../../utils/orderStatusMessage';
// import { Link } from 'react-router-dom';
// import { FaAngleRight } from "react-icons/fa"


// const statusConfig = (status) => {
//     switch (status?.toLowerCase()) {
//         case 'delivered':
//         case 'paid':
//             return { style: 'bg-green-50 text-green-700', icon: CheckCircle2 };
//         case 'cancelled':
//         case 'failed':
//             return { style: 'bg-red-50 text-red-700', icon: XCircle };
//         case 'shipped':
//         case 'out for delivery':
//             return { style: 'bg-blue-50 text-blue-700', icon: Truck };
//         case 'returned':
//         case 'refunded':
//             return { style: 'bg-purple-50 text-purple-700', icon: RotateCcw };
//         default:
//             return { style: 'bg-orange-50 text-orange-700', icon: Clock };
//     }
// };

// // Maps getStatusMessage's `tone` to a text color for the headline
// const toneTextColor = {
//     success: 'font-bold!',
//     danger: 'text-red-500',
//     info: 'text-blue-600',
//     warning: 'text-orange-600',
//     muted: 'text-gray-900',
// };

// const OrderCard = ({ order }) => {
//     const { style, icon: StatusIcon } = statusConfig(order.status);
//     const { text: statusMessage, tone: color } = getStatusMessage(order);
//     const items = order.items || [];
//     const primaryItem = items[0];
//     const extraCount = items.length - 1;

//     return (
//         <Link
//             to={`/order_details/${order.uid}`}
//             className="group block border border-gray-100 rounded-2xl bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-gray-200 transition-all duration-300"
//         >
//             {/* ══════════ MOBILE — compact stacked layout ══════════ */}
//             <div className="lg:hidden">

//                 <div className="flex gap-3 sm:gap-4 p-3 sm:p-4">

//                     <div className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 border border-gray-100 rounded-md md:rounded-lg overflow-hidden">
//                         <img
//                             src={primaryItem?.product_image?.replace("/upload/", "/upload/w_200/")}
//                             alt={primaryItem?.product_name}
//                             className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 max-w-[88%] max-h-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
//                         />
//                         {extraCount > 0 && (
//                             <div className="absolute top-0 left-0 bg-slate-900/85 text-white text-mobile-1 font-bold px-1.5 py-0.5 rounded-br-lg">
//                                 x{items.length}
//                             </div>
//                         )}
//                     </div>

//                     <div className="flex-1 min-w-0 flex flex-col justify-center gap-0.5">
//                         {/* <h3 className="font-semibold text-sm sm:text-base text-gray-900 line-clamp-1">
//                             {statusMessage}
//                         </h3> */}
//                         <h3 className={`font-medium text-[13px] sm:text-base line-clamp-1 ${toneTextColor[color] || 'text-gray-900'}`}>
//                             {statusMessage}
//                         </h3>
//                         <p className="text-xs text-gray-400 line-clamp-1">
//                             {primaryItem?.product_name}
//                             {extraCount > 0 && ` + ${extraCount} more`}
//                         </p>
//                     </div>

//                     <div className="self-center text-gray-500 group-hover:text-gray-600 transition-colors">
//                         <FaAngleRight />
//                     </div>
//                 </div>

//                 <div className="px-3.5 sm:px-4 py-2.5 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between">
//                     <span className={`inline-flex items-center gap-1.5 text-mobile-1 sm:text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide ${style}`}>
//                         <StatusIcon size={11} strokeWidth={2.5} />
//                         {order.status}
//                     </span>
//                     <span className="text-xs sm:text-sm font-bold text-gray-900">
//                         {formatPriceINR(order.total_amount)}
//                     </span>
//                 </div>
//             </div>

//             {/* ══════════ DESKTOP — spacious, thumbnail strip + horizontal info ══════════ */}
//             <div className="hidden lg:flex items-center gap-6 p-5">

//                 {/* Bigger image, with overlapping thumbnails for extra items instead of a badge */}
//                 {/* <div className="relative shrink-0 flex items-center -space-x-4">
//                     <div className="relative z-10 w-24 h-24 bg-gray-50 border border-gray-100 rounded-xl overflow-hidden">
//                         <img
//                             src={primaryItem?.product_image?.replace("/upload/", "/upload/w_200/")}
//                             alt={primaryItem?.product_name}
//                             className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
//                         />
//                     </div>
//                 </div> */}

//                 <div className="relative shrink-0 w-24 h-24 bg-gray-50 border border-gray-100 rounded-md md:rounded-lg overflow-hidden">
//                     <img
//                         src={primaryItem?.product_image?.replace("/upload/", "/upload/w_200/")}
//                         alt={primaryItem?.product_name}
//                         className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
//                     />
//                     {extraCount > 0 && (
//                         <div className="absolute top-0 left-0 bg-slate-900/85 text-white text-mobile-1 font-bold px-2 py-1 rounded-br-lg">
//                             x{items.length}
//                         </div>
//                     )}
//                 </div>

//                 {/* Status + product name, stacked, generous line-height */}
//                 <div className="flex-1 min-w-0">
//                     {/* <h3 className="font-bold text-lg text-gray-900 mb-1.5">
//                         {statusMessage}
//                     </h3> */}
//                     <h3 className={`font-semibold text-base mb-1.5 ${toneTextColor[color] || 'text-gray-900'}`}>
//                         {statusMessage}
//                     </h3>
//                     <p className="text-sm text-gray-500 line-clamp-1">
//                         {primaryItem?.product_name}
//                         {extraCount > 0 && (
//                             <span className="text-gray-400"> + {extraCount} more item{extraCount !== 1 ? 's' : ''}</span>
//                         )}
//                     </p>
//                     <p className="text-xs text-gray-400 mt-2">
//                         Order #{order.uid}
//                     </p>
//                 </div>

//                 {/* Status badge */}
//                 <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide shrink-0 ${style}`}>
//                     <StatusIcon size={14} strokeWidth={2.5} />
//                     {order.status}
//                 </span>

//                 {/* Price, right-aligned own column */}
//                 <div className="text-right shrink-0 w-28">
//                     <p className="text-mobile-2 text-gray-400 font-bold uppercase tracking-wide mb-0.5">Total</p>
//                     <p className="text-lg font-bold text-gray-900">{formatPriceINR(order.total_amount)}</p>
//                 </div>

//                 {/* Chevron, its own breathing room */}
//                 <div className="shrink-0 w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-slate-800 group-hover:text-white group-hover:border-slate-800 transition-colors">
//                     <FaAngleRight />
//                 </div>

//             </div>
//         </Link>
//     );
// };

// export default OrderCard;




import React from 'react';
import { CheckCircle2, XCircle, Truck, RotateCcw, Clock } from 'lucide-react';
import { formatPriceINR } from '../../../utils/formatPriceINR';
import { getStatusMessage } from '../../../utils/orderStatusMessage';
import { Link } from 'react-router-dom';
import { FaAngleRight, FaRegCheckCircle } from "react-icons/fa"

const statusConfig = (status) => {
    switch (status?.toLowerCase()) {
        case 'delivered':
        case 'paid': return { style: 'bg-green-50 text-green-700', icon: CheckCircle2 };
        case 'cancelled':
        case 'failed': return { style: 'bg-red-50 text-red-700', icon: XCircle };
        case 'shipped':
        case 'out for delivery': return { style: 'bg-blue-50 text-blue-700', icon: Truck };
        case 'returned':
        case 'refunded': return { style: 'bg-purple-50 text-purple-700', icon: RotateCcw };
        default: return { style: 'bg-orange-50 text-orange-700', icon: Clock };
    }
};

const OrderCard = ({ order }) => {
    const { style, icon: StatusIcon } = statusConfig(order.status);
    const { text: statusMessage, color } = getStatusMessage(order); // Seedha color nikal liya
    const items = order.items || [];
    const primaryItem = items[0];
    const extraCount = items.length - 1;

    return (
        <Link
            to={`/order_details/${order.uid}`}
            className="group border border-gray-100 rounded-2xl bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-gray-200 transition-all duration-300 flex flex-col lg:flex-row lg:items-center lg:p-5 lg:gap-6"
        >
            <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 lg:p-0 flex-1 min-w-0 items-center">
                <div className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gray-50 border border-gray-100 rounded-md md:rounded-lg overflow-hidden">
                    <img
                        src={primaryItem?.product_image?.replace("/upload/", "/upload/w_200/")}
                        alt={primaryItem?.product_name}
                        className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 max-w-[88%] max-h-[88%] lg:max-w-[85%] lg:max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    {extraCount > 0 && (
                        <div className="absolute top-0 left-0 bg-slate-900/85 text-white text-mobile-1 font-bold px-1.5 py-0.5 lg:px-2 lg:py-1 rounded-br-lg">
                            x{items.length}
                        </div>
                    )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-center gap-0.5 lg:gap-0 lg:block">
                    {/* Yahan seedha ${color} laga diya bina mapping ke */}
                    <h3 className={`font-medium lg:font-semibold text-[13px] sm:text-base lg:mb-1.5 line-clamp-1 ${color}`}>
                        {statusMessage}
                    </h3>

                    <p className="text-xs lg:text-sm text-gray-400 lg:text-gray-500 line-clamp-1">
                        {primaryItem?.product_name}
                        {extraCount > 0 && (
                            <span className="lg:text-gray-400">
                                <span className="lg:hidden"> + {extraCount} more</span>
                                <span className="hidden lg:inline"> + {extraCount} more item{extraCount !== 1 ? 's' : ''}</span>
                            </span>
                        )}
                    </p>

                    <p className="hidden lg:block text-xs text-gray-400 mt-2">
                        Order #{order.uid}
                    </p>
                </div>

                <div className="lg:hidden shrink-0 text-gray-500 group-hover:text-gray-600 transition-colors">
                    <FaAngleRight />
                </div>
            </div>

            <div className="px-3.5 sm:px-4 py-2.5 lg:p-0 bg-gray-50/70 lg:bg-transparent border-t border-gray-100 lg:border-t-0 flex items-center justify-between lg:justify-end lg:gap-6">
                <div className={`inline-flex items-center gap-1.5 text-mobile-1 sm:text-mobile-3 font-bold px-2 lg:px-3 py-1 lg:py-1.5 rounded-md lg:rounded-lg uppercase tracking-wide shrink-0 ${style}`}>
                    <StatusIcon className="size-2.75 lg:size-3.5" strokeWidth={2.5} />
                    <span className='' >{order.status}</span>
                </div>

                <div className="text-right shrink-0 lg:w-28">
                    <p className="hidden lg:block text-mobile-2 text-gray-400 font-bold uppercase tracking-wide mb-0.5">Total</p>
                    <p className="text-xs sm:text-sm lg:text-lg font-bold text-gray-900">{formatPriceINR(order.total_amount)}</p>
                </div>

                <div className="hidden lg:flex shrink-0 w-9 h-9 rounded-full border border-gray-200 items-center justify-center text-gray-400 group-hover:bg-slate-800 group-hover:text-white group-hover:border-slate-800 transition-colors">
                    <FaAngleRight />
                </div>
            </div>
        </Link>
    );
};

export default OrderCard;