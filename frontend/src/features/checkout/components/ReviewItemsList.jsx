import React from 'react'
import { formatPriceINR } from '../../../utils/formatPriceINR'

// Full, un-truncated product list for the Review step -- every item, every
// spec, no "show more" collapsing. The sidebar OrderSummery keeps a compact
// preview during address selection; this is the "make sure this is really
// what I'm buying" view before paying.
const ReviewItemsList = ({ cartEntries = [] }) => {

    if (cartEntries.length === 0) return null;

    return (
        <div className="bg-white shadow-lg shadow-zinc-200/30 border border-zinc-200/50 rounded-md md:rounded-lg overflow-hidden">

            <div className="p-4 md:p-6 border-b border-gray-200 bg-zinc-50">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800"> 
                    Order Items <span className="text-gray-400 font-medium">({cartEntries.length})</span>
                </h2>
            </div>

            <div className="p-3 md:p-4 flex flex-col gap-3">
                {cartEntries.map((entry) => {
                    const { uid, product, quantity, sub_total } = entry;
                    const specs = product?.attribute_values.slice(0, 2) || [];
                    const showStrike = product?.discount_percent > 0 && product?.mrp > product?.price;

                    return (
                        <div key={uid} className="flex gap-3 md:gap-4 p-3 border border-gray-100 rounded-lg">

                            <div className="w-15 h-15 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-lg overflow-hidden shrink-0 bg-gray-50 border border-gray-100">
                                <img src={product?.image} alt={product?.product_name} className="w-full h-full object-cover mix-blend-multiply" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-800 text-mobile-1 sm:text-sm md:text-base leading-snug line-clamp-2">
                                    {product?.product_name}
                                </p>

                                {specs.length > 0 && (
                                    <div className="flex flex-wrap md:flex-nowrap gap-1.5 mt-1 md:mt-2">
                                        {specs.map(s => (
                                            <span key={s.uid} className="text-8px md:text-xs line-clamp-1 font-semibold text-gray-500 border border-gray-200 px-1.5 py-0.5 rounded-sm">
                                                {s.value}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <p className="text-mobile-1 sm:text-xs md:text-sm text-gray-500 mt-1 sm:mt-2">Qty: {quantity}</p>
                            </div>

                            <div className="text-right shrink-0 flex flex-col items-end justify-center">
                                {showStrike && (
                                    <p className="text-mobile-2 sm:text-xs text-gray-400 line-through">
                                        {formatPriceINR(product.mrp * quantity)}
                                    </p>
                                )}
                                <p className="font-bold text-gray-900 text-sm md:text-base">
                                    {formatPriceINR(sub_total)}
                                </p>
                                {product?.discount_percent > 0 && (
                                    <p className="text-mobile-1 sm:text-mobile-2 font-semibold text-emerald-600 mt-0.5">
                                        {product.discount_percent}% off
                                    </p>
                                )}
                            </div>

                        </div>
                    );
                })}
            </div>

        </div>
    )
}

export default ReviewItemsList;