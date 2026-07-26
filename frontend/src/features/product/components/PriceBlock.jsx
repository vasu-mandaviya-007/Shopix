// import React from 'react';
// import { Rating } from '@mui/material';
// import { CiCircleInfo } from 'react-icons/ci';
// import { formatPriceINR } from '../../../utils/formatPriceINR';


// const PriceBlock = ({ product, selectedVariant }) => {

//     const displayVariant = product?.product?.display_variant;
//     const savings = displayVariant ? displayVariant.price - displayVariant.discount_price : 0;

//     return (
//         <div className="mt-4 sm:mt-5 flex items-start sm:items-center justify-between gap-3 flex-wrap">
//             <div className="flex items-end gap-2.5 sm:gap-3.5 flex-wrap">
//                 {selectedVariant?.price > 0 ? (
//                     <>
//                         <span className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
//                             {formatPriceINR(selectedVariant?.price)}
//                         </span>
//                         {selectedVariant?.mrp > 0 && (
//                             <strike className="text-slate-400 text-sm sm:text-base font-medium">
//                                 {formatPriceINR(selectedVariant?.mrp)}
//                             </strike>
//                         )}
//                     </>
//                 ) : (
//                     <span className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
//                         {formatPriceINR(selectedVariant?.mrp)}
//                     </span>
//                 )}

//                 {selectedVariant?.discount_percent > 0 && (
//                     <div className="flex items-center gap-1.5">
//                         <span className="inline-flex items-center px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-xs sm:text-sm">
//                             {selectedVariant?.discount_percent}% off
//                         </span>

//                         <div className="relative group">
//                             <CiCircleInfo className="text-base sm:text-lg text-slate-400 cursor-help" />
//                             <div className="absolute text-xs text-nowrap bg-white z-10 invisible opacity-0 scale-95 duration-200 transition-all origin-top-left group-hover:visible group-hover:opacity-100 group-hover:scale-100 rounded-xl shadow-xl ring-1 ring-slate-200 left-0 top-full mt-2 w-72">
//                                 <div className="p-4">
//                                     <h3 className="font-semibold text-sm text-slate-900 pb-3 mb-3 border-b border-slate-100">
//                                         Price details
//                                     </h3>
//                                     <div className="flex justify-between gap-6 mb-2.5">
//                                         <div>
//                                             <p className="text-nowrap font-medium text-slate-500 text-xs sm:text-sm">
//                                                 Maximum retail price
//                                             </p>
//                                             <p className="text-[11px] text-slate-400">(incl. of all taxes)</p>
//                                         </div>
//                                         <span className="line-through text-slate-400 text-sm">
//                                             ₹{displayVariant?.price}
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between pb-2.5 mb-2.5 border-b border-dashed border-slate-200 gap-6">
//                                         <p className="text-nowrap font-medium text-slate-500 text-xs sm:text-sm">
//                                             Selling price
//                                         </p>
//                                         <span className="text-sm text-slate-700">₹{displayVariant?.discount_price}</span>
//                                     </div>
//                                 </div>
//                                 <div className="px-4 pb-4">
//                                     <p className="text-emerald-600 text-xs sm:text-sm font-medium bg-emerald-50 rounded-lg px-3 py-2">
//                                         You save ₹{savings} ({displayVariant?.discount_percent}%) on this product
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>

//             <div className="flex items-center gap-1.5 bg-slate-50 rounded-full px-3 py-1.5">
//                 <Rating value={Number(product.product.average_rating)} precision={0.5} readOnly size="small" />
//                 <p className="text-xs text-slate-500 font-medium whitespace-nowrap">
//                     ({product.product.total_reviews} reviews)
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default PriceBlock;




import React from 'react';
import { Rating } from '@mui/material';
import { CiCircleInfo } from 'react-icons/ci';
import { formatPriceINR } from '../../../utils/formatPriceINR';


const PriceBlock = ({ product, selectedVariant }) => {

    const displayVariant = product?.product?.display_variant;
    const savings = displayVariant ? displayVariant.mrp - displayVariant.price : 0;

    return (
        <div className="mt-4 sm:mt-5 flex items-start sm:items-center justify-between gap-3 flex-wrap">
            <div className="flex items-end gap-2.5 sm:gap-3.5 flex-wrap">
                {selectedVariant?.price > 0 ? (
                    <>
                        <span className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                            {formatPriceINR(selectedVariant?.price)}
                        </span>
                        {selectedVariant?.mrp > 0 && (
                            <strike className="text-slate-400 text-sm sm:text-base font-medium">
                                {formatPriceINR(selectedVariant?.mrp)}
                            </strike>
                        )}
                    </>
                ) : (
                    <span className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                        {formatPriceINR(selectedVariant?.mrp)}
                    </span>
                )}

                {selectedVariant?.discount_percent > 0 && (
                    <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-xs sm:text-sm">
                            {selectedVariant?.discount_percent}% off
                        </span>

                        <div className="relative group">
                            <CiCircleInfo className="text-base sm:text-lg text-slate-400 cursor-help" />
                            <div className="absolute text-xs bg-white z-10 invisible opacity-0 scale-95 duration-200 transition-all origin-top-left group-hover:visible group-hover:opacity-100 group-hover:scale-100 rounded-xl shadow-xl ring-1 ring-slate-200 right-0 sm:left-0 sm:right-auto top-full mt-2 w-72 max-w-[80vw]">
                                <div className="p-4">
                                    <h3 className="font-semibold text-sm text-slate-900 pb-3 mb-3 border-b border-slate-100">
                                        Price details
                                    </h3>
                                    <div className="flex justify-between gap-6 mb-2.5">
                                        <div>
                                            <p className="font-medium text-slate-500 text-xs sm:text-sm">
                                                Maximum retail price
                                            </p>
                                            <p className="text-mobile-2 text-slate-400">(incl. of all taxes)</p>
                                        </div>
                                        <span className="line-through text-slate-400 text-sm shrink-0">
                                            ₹{displayVariant?.mrp}
                                        </span>
                                    </div>
                                    <div className="flex justify-between pb-2.5 mb-2.5 border-b border-dashed border-slate-200 gap-6">
                                        <p className="font-medium text-slate-500 text-xs sm:text-sm">
                                            Selling price
                                        </p>
                                        <span className="text-sm text-slate-700 shrink-0">₹{displayVariant?.price}</span>
                                    </div>
                                </div>
                                <div className="px-4 pb-4">
                                    <p className="text-emerald-600 text-xs sm:text-sm font-medium bg-emerald-50 rounded-lg px-3 py-2">
                                        You save ₹{savings} ({displayVariant?.discount_percent}%) on this product
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 rounded-full px-3 py-1.5">
                <Rating value={Number(product.product.average_rating)} precision={0.5} readOnly size="small" />
                <p className="text-xs text-slate-500 font-medium whitespace-nowrap">
                    ({product.product.total_reviews} reviews)
                </p>
            </div>
        </div>
    );
};

export default PriceBlock;