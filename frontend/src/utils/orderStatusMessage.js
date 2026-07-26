// // utils/orderStatusMessage.js

// const formatDate = (dateStr) => {
//     if (!dateStr) return "";
//     return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
// };

// export const getStatusMessage = (order) => {
//     const status = order.status?.toLowerCase(); 
//     const placedDate = formatDate(order.created_at);
//     const deliveredDate = formatDate(order.delivered_at);
//     // fallback for statuses that don't have a dedicated timestamp field yet
//     const updatedDate = formatDate(order.updated_at);

//     switch (status) {
//         case 'delivered':
//             return { text: `Delivered on ${deliveredDate}`, tone: 'success' };
//         case 'cancelled':
//             return { text: `Cancelled on ${updatedDate}`, tone: 'danger' };
//         case 'returned':
//             return { text: `Returned on ${updatedDate}`, tone: 'muted' };
//         case 'refunded':
//             return { text: `Refund completed`, tone: 'muted' };
//         case 'failed':
//             return { text: `Payment failed`, tone: 'danger' };
//         case 'out for delivery':
//             return { text: `Out for delivery today`, tone: 'info' };
//         case 'shipped':
//             return { text: `Shipped · on the way`, tone: 'info' };
//         case 'processing':
//             return { text: `Preparing your order`, tone: 'muted' };
//         case 'on hold':
//             return { text: `On hold · under review`, tone: 'warning' };
//         case 'paid':
//             return { text: `Order confirmed on ${placedDate}`, tone: 'muted' };
//         default: // pending
//             return { text: `Placed on ${placedDate}`, tone: 'muted' };
//     }
// };





const formatDate = (dateStr) => dateStr ? new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : "";

export const getStatusMessage = (order) => {
    const status = order.status?.toLowerCase();
    const placed = formatDate(order.created_at);
    const updated = formatDate(order.updated_at);

    switch (status) {
        case 'delivered': return { text: `Delivered on ${formatDate(order.delivered_at)}`, color: 'font-bold!' };
        case 'cancelled': return { text: `Cancelled on ${updated}`, color: 'text-red-500' };
        case 'failed': return { text: `Payment failed`, color: 'text-red-500' };
        case 'out for delivery': return { text: `Out for delivery today`, color: 'text-blue-600' };
        case 'shipped': return { text: `Shipped · on the way`, color: 'text-blue-600' };
        case 'on hold': return { text: `On hold · under review`, color: 'text-orange-600' };
        case 'refunded': return { text: `Refund completed`, color: 'text-gray-900' };
        case 'returned': return { text: `Returned on ${updated}`, color: 'text-gray-900' };
        case 'processing': return { text: `Preparing your order`, color: 'text-gray-900' };
        case 'paid': return { text: `Order confirmed on ${placed}`, color: 'text-gray-900' };
        default: return { text: `Placed on ${placed}`, color: 'text-gray-900' };
    }
};