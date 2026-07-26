import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { ImSpinner3 } from 'react-icons/im';
import { FaArrowDown, FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import { FaImage } from 'react-icons/fa6';
import { formatPriceINR } from '../../../utils/formatPriceINR.js';

const CartItem = ({ item, isUpdating, increaseQuantity, decreaseQuantity, removeFromCart }) => {

    const itemId = item?.product?.uid ?? item?.variant_id;
    const quantity = item?.quantity ?? 0;

    // `isUpdating` (actionLoading[itemId] from context) only tells us THIS
    // item has a request in flight — it doesn't say which of the three
    // controls triggered it. Tracking that locally lets only the clicked
    // control show a spinner while the other two stay visible-but-disabled,
    // instead of the whole row going into an ambiguous "something is loading"
    // state.
    const [pendingAction, setPendingAction] = useState(null); // 'dec' | 'inc' | 'remove' | null

    useEffect(() => {
        if (!isUpdating) setPendingAction(null);
    }, [isUpdating]);

    const handleDecrement = () => {
        if (isUpdating) return;
        setPendingAction('dec');
        decreaseQuantity(itemId);
    };

    const handleIncrement = () => {
        if (isUpdating) return;
        setPendingAction('inc');
        increaseQuantity(itemId);
    };

    const handleRemove = () => {
        if (isUpdating) return;
        setPendingAction('remove');
        removeFromCart(itemId);
    };

    return (
        <div className="p-4 md:p-6 flex flex-col justify-between gap-4 md:gap-6 hover:bg-gray-50/50 transition-colors" id={`cart-item-${item?.id || itemId}`}>

            {/* Left Side: Image + Details */}
            <div className='flex gap-4 md:gap-5 w-full sm:w-auto flex-1'>

                {/* Product Image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0 bg-white border border-gray-200 rounded-lg flex justify-center items-center overflow-hidden relative p-1.5">
                    {item?.product?.image ? (
                        <img
                            src={item?.product?.image}
                            alt={item?.product?.product_name || "Product"}
                            className="max-w-full! max-h-full! absolute m-auto top-0 right-0 left-0 bottom-0"
                        />
                    ) : (
                        <FaImage className='text-gray-300 text-3xl' />
                    )}
                </div>

                {/* Product Details */}
                <div className="flex flex-col items-start justify-center flex-1">
                    <Link to={`/product/${item?.product?.product_slug}?variant=${item?.product?.uid}`} className="text-sm md:text-base font-semibold text-gray-800 hover:text-blue-600 line-clamp-1 leading-snug">
                        {item.product?.product_name}
                        {" "}
                        {item.product?.attribute_values?.length > 0 && (
                            <>
                                (
                                {item.product.attribute_values.map(attribute => attribute.value).join(" / ")}
                                )
                            </>
                        )}
                    </Link>

                    <p className="text-mobile-2 md:text-xs font-semibold text-gray-400 mt-1 md:mt-1.5 uppercase tracking-wider">
                        Stock: <span className={item?.product?.stock_qty > 5 ? "text-green-600" : "text-orange-500"}>{item?.product?.stock_qty}</span>
                    </p>

                    {/* Attributes */}
                    <div className='mt-1 md:mt-1.5 flex flex-wrap line-clamp-1 md:flex-wrap items-center gap-1.5 text-mobile-2 md:text-xs text-gray-500 font-medium'>
                        {item?.product?.attribute_values?.slice(0, 3)?.map((attribute, index) => (
                            <span key={index} className='bg-gray-100 px-2 py-0.5 rounded-sm text-nowrap capitalize border border-gray-200'>
                                {attribute?.attribute_name}: {attribute?.value}
                            </span>
                        ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-end gap-2 mt-2.5">
                        <span className="text-base font-bold text-gray-900">{formatPriceINR(item?.sub_total)}</span>
                        {item?.product?.mrp > 0 && <span className="text-xs text-gray-400 line-through mb-0.5">{formatPriceINR(item?.product?.mrp * item?.quantity)}</span>}
                        {
                            item?.product?.discount_percent > 0 &&
                            <div className="md:text-sm flex items-center gap-1 text-[13px] text-nowrap font-semibold text-green-600">
                                <FaArrowDown />
                                {item?.product?.discount_percent}% Off
                            </div>
                        }
                    </div>
                </div>
            </div>

            {/* Right Side: Quantity + Actions */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">

                <div className='flex items-center'>

                    <button
                        onClick={handleDecrement}
                        disabled={isUpdating || quantity <= 1}
                        aria-label="Decrease quantity"
                        className='border border-gray-300 cursor-pointer rounded-full p-2 text-black/70 disabled:opacity-40 disabled:cursor-not-allowed'
                    >
                        {pendingAction === 'dec' && isUpdating
                            ? <ImSpinner3 size={10} className="animate-spin" />
                            : <FaMinus className='md:text-mobile-1 text-7px' />}
                    </button>

                    <p className='lg:w-12 w-8 border border-gray-300 lg:text-sm text-xs rounded-xs py-1 outline-none text-center mx-2'>
                        {quantity}
                    </p>

                    <button
                        onClick={handleIncrement}
                        disabled={isUpdating || quantity >= 5}
                        aria-label="Increase quantity"
                        className='border border-gray-300 cursor-pointer rounded-full p-2 text-black/70 disabled:opacity-40 disabled:cursor-not-allowed'
                    >
                        {pendingAction === 'inc' && isUpdating
                            ? <ImSpinner3 size={10} className="animate-spin" />
                            : <FaPlus className='md:text-mobile-1 text-7px' />}
                    </button>

                </div>

                <Button
                    onClick={handleRemove}
                    variant='outlined'
                    color='error'
                    size="small"
                    disabled={isUpdating}
                    loading={pendingAction === 'remove' && isUpdating}
                    loadingIndicator={<ImSpinner3 size={15} className="animate-spin" />}
                    className='min-w-0 px-2! py-1.5! md:px-3! md:py-1.5! rounded-md! capitalize! hover:bg-red-50!'
                >
                    <FaTrash className='md:mr-1.5 text-xs' /> <span className="hidden md:block text-xs font-bold">Remove</span>
                </Button>

            </div>
        </div>
    );
};

export default CartItem;