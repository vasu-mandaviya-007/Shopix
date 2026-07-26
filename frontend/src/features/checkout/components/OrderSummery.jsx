

import React, { useState } from 'react'
import { Button } from '@mui/material'
import { FaShoppingCart, FaTruck } from 'react-icons/fa'
import { FiInfo, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { PiSpinner } from 'react-icons/pi'
import { formatPriceINR } from '../../../utils/formatPriceINR'

const COLLAPSED_COUNT = 2;

const OrderSummery = ({ cart, showItems = true, action = null }) => {

    const [showMore, setShowMore] = useState(false);

    const cartEntries = cart?.cart_items || [];
    const mrpTotal = cart?.mrp_total || 0;
    const mrpDiscount = cart?.discount_on_mrp || 0;
    const discountAmt = cart?.discount_amount || 0;
    const promoCode = cart?.coupon?.code;
    const shippingFee = cart?.shipping_cost || 0;
    const codFee = cart?.cod_fee || 0;
    const taxAmount = cart?.tax_amount || 0;
    const taxRate = cart?.tax_rate || 0;
    const total = cart?.total_price || 0;

    const hiddenCount = Math.max(cartEntries.length - COLLAPSED_COUNT, 0);
    const visibleEntries = showMore ? cartEntries : cartEntries.slice(0, COLLAPSED_COUNT);
    const hasTaxInfo = taxAmount > 0;

    return ( 

        <div className="w-full mt-10 sm:mt-0 lg:w-100 xl:w-110 shrink-0 order-1 lg:order-2">

            <div className="sticky top-20 bg-white rounded-xl shadow-xl shadow-zinc-200/30 border border-zinc-100 p-6 sm:p-8 sm:pt-7">

                <h3 className="text-lg font-black text-zinc-900 pb-6 mb-6 border-b-2 border-b-gray-100 flex items-center gap-2">
                    <FaShoppingCart className="text-blue-500" /> Order Summary
                </h3>

                {showItems && cartEntries.length > 0 && (
                    <>
                        <div className={`flex flex-col gap-4 pr-2 ${showMore && cartEntries.length > 4 ? 'max-h-75 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-200' : ''}`}>

                            {visibleEntries.map((entry) => {
                                const { uid, product, quantity, sub_total } = entry;
                                const specs = (product?.attribute_values || []).slice(0, 2);
                                const showStrike = product?.discount_percent > 0 && product?.mrp > product?.price;

                                return (
                                    <div key={uid} className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-zinc-50 border border-zinc-100">
                                            <img src={product?.image} alt={product?.product_name} className="w-full h-full object-cover mix-blend-multiply" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-zinc-800 truncate">{product?.product_name}</p>
                                            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                                                {specs.map(s => (
                                                    <span key={s.uid} className="text-mobile-1 font-bold text-zinc-500 border border-zinc-200 px-1.5 rounded-sm">
                                                        {s.value}
                                                    </span>
                                                ))}
                                                <span className="text-xs font-medium text-zinc-500">Qty: {quantity}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {showStrike && (
                                                <p className="text-mobile-2 text-zinc-400 line-through">
                                                    {formatPriceINR(product.mrp * quantity)}
                                                </p>
                                            )}
                                            <p className="text-sm font-black text-zinc-900">
                                                {formatPriceINR(sub_total)}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>

                        {hiddenCount > 0 && (
                            <button
                                onClick={() => setShowMore(v => !v)}
                                className="w-full mt-2 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                                {showMore ? (
                                    <>Show less <FiChevronUp className="text-sm" /></>
                                ) : (
                                    <>Show {hiddenCount} more item{hiddenCount !== 1 ? 's' : ''} <FiChevronDown className="text-sm" /></>
                                )}
                            </button>
                        )}

                        <div className="h-px w-full bg-zinc-100 my-6"></div>
                    </>
                )}

                <div className="flex flex-col gap-4 font-medium text-sm">

                    <div className={`flex justify-between items-center text-base-500 relative ${hasTaxInfo ? 'group cursor-help' : ''}`}>

                        <div className="flex items-center gap-1.5 text-base-700">
                            <span>Total MRP</span>
                            {hasTaxInfo && <FiInfo className="text-zinc-400 text-[13px] hover:text-blue-500 transition-colors" />}
                            {hasTaxInfo && (
                                <span className="text-mobile-1 font-semibold text-zinc-400 hidden sm:inline-block mt-0.5">
                                    (incl. of all taxes)
                                </span>
                            )}
                        </div>

                        <span className="font-semibold text-zinc-800">
                            {formatPriceINR(mrpTotal)}
                        </span>

                        {hasTaxInfo && (
                            <div className="absolute left-0 top-full w-56 sm:w-64 bg-white border border-gray-200 shadow-xl overflow-hidden rounded-md z-20 invisible opacity-0 translate-y-2 transition-all duration-300 group-hover:visible group-hover:delay-500 group-hover:opacity-100 group-hover:translate-y-0">

                                <h3 className="font-semibold px-4 pt-3 pb-2 text-xs uppercase tracking-widest text-gray-800 border-b border-zinc-100 rounded-t-xl">
                                    Tax Breakdown
                                </h3>

                                <div className="px-4 py-3 flex flex-col gap-2.5">
                                    <div className="flex justify-between text-xs text-base-500 font-medium">
                                        <span>Base Price</span>
                                        <span>{formatPriceINR(mrpTotal - taxAmount)}</span>
                                    </div>

                                    <div className="flex justify-between text-xs text-base-500 font-medium">
                                        <span>GST ({taxRate}%)</span>
                                        <span>{formatPriceINR(taxAmount)}</span>
                                    </div>

                                    <div className="flex justify-between text-xs font-bold text-zinc-800 pt-2.5 border-t border-dashed border-zinc-200 mt-0.5">
                                        <span>Total MRP</span>
                                        <span>{formatPriceINR(mrpTotal)}</span>
                                    </div>
                                </div>

                                <div className="px-4 py-2 bg-emerald-50 border-t border-emerald-100">
                                    <p className="text-mobile-1 font-bold text-emerald-600 text-center uppercase tracking-wider">
                                        Tax is already included
                                    </p>
                                </div>
                            </div>
                        )}

                    </div>

                    {mrpDiscount > 0 && (
                        <div className="flex justify-between text-emerald-500 ">
                            <span>Discount on MRP</span>
                            <span>−{formatPriceINR(mrpDiscount)}</span>
                        </div>
                    )}
                    {discountAmt > 0 && (
                        <div className="flex justify-between text-emerald-500 ">
                            <span>Promo {promoCode ? `(${promoCode.toUpperCase()})` : ''}</span>
                            <span>−{formatPriceINR(discountAmt)}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-base-700">
                        <span>Shipping</span>
                        <span className={`${shippingFee === 0 ? 'text-emerald-500' : 'text-base-800'}`}>
                            {shippingFee === 0 ? 'Free' : formatPriceINR(shippingFee)}
                        </span>
                    </div>
                    {codFee > 0 && (
                        <div className="flex justify-between text-base-700">
                            <span>COD Handling Fee</span>
                            <span className="text-base-800">{formatPriceINR(codFee)}</span>
                        </div>
                    )}
                    {hasTaxInfo && (
                        <div className="flex justify-between text-base-400 text-xs">
                            <span>Includes Tax ({taxRate}%)</span>
                            <span>{formatPriceINR(taxAmount)}</span>
                        </div>
                    )}

                    <div className="flex justify-between items-end mt-3 pt-4 border-t border-dashed border-base-200">
                        <span className="text-base font-bold text-base-800">Total to pay</span>
                        <span className="text-2xl font-black text-blue-600 tracking-tight">{formatPriceINR(total)}</span>
                    </div>

                    {action && (
                        <Button
                            onClick={action.onClick}
                            loading={action.loading}
                            loadingPosition='end'
                            loadingIndicator={<PiSpinner className='text-xl animate-spin' />}
                            variant='contained'
                            size='large'
                            endIcon={<FaTruck className='text-sm!' />}
                            className="w-full mt-5! h-12! shadow-md!"
                        >
                            {action.label}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default OrderSummery;

