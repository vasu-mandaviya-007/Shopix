



// =================================================================================
// DESIGN - 1
// =================================================================================


// import React, { useContext } from 'react'
// import { CiCircleInfo } from 'react-icons/ci';
// import { Link, useNavigate } from 'react-router-dom';
// import { formatPriceINR } from '../../utils/formatPriceINR';
// import { Button } from '@mui/material';
// import { FaShoppingCart } from 'react-icons/fa';
// import WishlistButton from '../WishlistButton';
// import { useCartStore } from '../../store/cartStore';

// const SpecListLayout = ({ product }) => {

//     const addToCart = useCartStore(state => state.addToCart);
//     const navigate = useNavigate();

//     const isNewProduct = (createdAt) => {
//         const createdDate = new Date(createdAt);
//         const currentDate = new Date();
//         const diffTime = currentDate - createdDate;
//         const diffDays = diffTime / (1000 * 60 * 60 * 24);
//         return diffDays <= 7;
//     };

//     return (

//         <div className="bg-white group relative overflow-hidden shadow-xs sm:shadow border border-gray-200 p-2 sm:p-3 lg:p-4 flex flex-col transition-shadow hover:shadow-md">

//             <div className='absolute top-2 right-2 md:top-4 md:right-4 translate-x-8 opacity-0 pointer-events-none group-hover:translate-x-0 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-1'>
//                 <WishlistButton productId={product?.uid} />
//             </div>

//             <Link to={`/product/${product.product_slug}/?variant=${product.uid}`} className="text-sm font-medium text-gray-800 mb-2 leading-snug">

//                 <div className="relative w-full overflow-hidden">

//                     {isNewProduct(product.created_at) && (
//                         <span className="absolute top-0 right-0 sm:top-2 sm:right-2 bg-gray-800 text-white px-1.5 py-0.5 z-2 text-9px sm:text-mobile-1 md:text-xs font-medium uppercase tracking-wide">
//                             new
//                         </span>
//                     )}

//                     <div className='h-36 sm:h-44 md:h-50 lg:h-55 xl:h-64 max-w-28 sm:max-w-32 lg:max-w-36 m-auto flex items-center justify-center bg-white'>
//                         <img
//                             src={product?.images?.filter(img => img.is_main)[0]?.image || product?.images?.[0]?.image}
//                             alt={product.product_name}
//                             className="absolute top-1/2 p-1 lg:p-3 left-1/2 -translate-1/2 max-w-full! max-h-full! m-auto"
//                             loading='lazy'
//                             onError={(e) => e.target.src = 'https://via.placeholder.com/500?text=Product+Image'}
//                         />
//                     </div>

//                 </div>

//                 <div className="flex mt-2 flex-col grow">

//                     <div className="text-9px sm:text-mobile-1 lg:text-xs text-gray-400 uppercase tracking-wide mb-1 font-semibold">
//                         {product?.primary_category}
//                     </div>

//                     <h1 className="text-mobile-2 sm:text-sm font-medium text-gray-800 mb-1 lg:mb-2 leading-snug line-clamp-2 sm:line-clamp-1">
//                         {product.product_name}
//                     </h1>

//                     <div className='mb-1.5 max-md:hidden leading-snug line-clamp-1 text-mobile-2 lg:text-xs text-gray-500 font-medium'>
//                         {product?.attribute_values?.slice(0, 2).map((attribute, index) => (
//                             `${attribute?.attribute_name.charAt(0).toUpperCase() + attribute?.attribute_name.slice(1).toLowerCase()} : ${attribute?.value}${index !== product?.attribute_values?.slice(0, 2).length - 1 ? ', ' : ''}`
//                         )).join("")}
//                     </div>

//                     <div className="hidden md:flex items-center gap-1.5 mb-2">
//                         <div className="flex gap-0.5">
//                             {[...Array(4)].map((_, i) => (
//                                 <span key={i} className="text-primary-500 text-xs">★</span>
//                             ))}
//                         </div>
//                         <span className="text-xs text-gray-400">5 (reviews)</span>
//                     </div>

//                     <div className='flex flex-col-reverse items-start gap-0.5 sm:gap-1 xl:flex-row xl:items-center xl:gap-3'>
//                         <div className='flex items-center gap-2 sm:gap-3'>
//                             {product?.mrp > 0 ? (
//                                 <>
//                                     <span className='font-semibold text-sm lg:text-base'>
//                                         {formatPriceINR(Math.trunc(product?.price))}
//                                     </span>
//                                     {product?.price > 0 && (
//                                         <strike className='text-gray-400 text-xs lg:text-sm'>
//                                             {formatPriceINR(Math.trunc(product?.mrp))}
//                                         </strike>
//                                     )}
//                                 </>
//                             ) : (
//                                 <span className='font-semibold text-sm lg:text-base'>
//                                     {formatPriceINR(Math.trunc(product?.price))}
//                                 </span>
//                             )}
//                         </div>
//                         {product?.discount_percent > 0 && (
//                             <p className='text-green-600 font-semibold text-mobile-1 sm:text-xs lg:text-sm'>
//                                 {product?.discount_percent}% off
//                             </p>
//                         )}
//                     </div>

//                 </div>

//             </Link>

//         </div>

//     )
// }

// export default SpecListLayout









// =================================================================================
// DESIGN - 2
// =================================================================================



// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
// import { formatPriceINR } from '../../utils/formatPriceINR';
// import { FaStar } from 'react-icons/fa';
// import { FaMinus, FaPlus, FaCartShopping } from 'react-icons/fa6';
// import WishlistButton from '../WishlistButton';
// import { useCartStore } from '../../store/cartStore';

// const isNewProduct = (createdAt) => {
//     if (!createdAt) return false;
//     const diffDays = (new Date() - new Date(createdAt)) / (1000 * 60 * 60 * 24);
//     return diffDays <= 7;
// };

// const QtyStepper = ({ qty, setQty }) => (
//     <div className='flex items-center h-9 border border-gray-200 rounded-full text-gray-700 shrink-0' onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
//         <button
//             onClick={() => setQty(q => Math.max(1, q - 1))}
//             className='cursor-pointer w-9 h-full flex items-center justify-center hover:text-primary-600'
//             aria-label="Decrease quantity"
//         >
//             <FaMinus className='text-9px' />
//         </button>
//         <span className='w-5 text-center text-xs font-medium'>{qty}</span>
//         <button
//             onClick={() => setQty(q => q + 1)}
//             className='cursor-pointer w-9 h-full flex items-center justify-center hover:text-primary-600'
//             aria-label="Increase quantity"
//         >
//             <FaPlus className='text-9px' />
//         </button>
//     </div>
// );

// const Badges = ({ product, className = '' }) => (
//     <div className={`absolute z-5 flex items-start justify-between inset-x-2 top-2 pointer-events-none ${className}`}>
//         {product?.discount_percent > 0 ? (
//             <span className='bg-red-600 text-white text-mobile-1 font-semibold px-2 py-0.5 rounded-sm'>Sale</span>
//         ) : <span />}
//         {isNewProduct(product?.created_at) && (
//             <span className='bg-gray-900 text-white text-mobile-1 font-semibold px-2 py-0.5 rounded-sm'>New</span>
//         )}
//     </div>
// );

// const RatingRow = ({ product }) => (
//     product?.rating > 0 ? (
//         <div className='flex items-center gap-1.5 mb-1.5'>
//             <div className='flex gap-0.5'>
//                 {[...Array(5)].map((_, i) => (
//                     <FaStar key={i} className={`text-mobile-2 ${i < Math.round(product.rating) ? 'text-amber-400' : 'text-gray-200'}`} />
//                 ))}
//             </div>
//             <span className='text-xs text-gray-400'>{product.rating.toFixed(1)}{product?.review_count ? ` · ${product.review_count} reviews` : ''}</span>
//         </div>
//     ) : null
// );

// const PriceRow = ({ product, size = 'base' }) => (
//     <div className='flex items-baseline gap-2 flex-wrap'>
//         <span className={`font-bold text-gray-900 ${size === 'lg' ? 'text-xl' : 'text-md sm:text-base'}`}>
//             {formatPriceINR(Math.trunc(product?.price))}
//         </span>
//         {product?.mrp > product?.price && (
//             <span className='text-xs text-gray-400 line-through'>
//                 {formatPriceINR(Math.trunc(product?.mrp))}
//             </span>
//         )}
//         {product?.discount_percent > 0 && (
//             <span className='text-xs font-semibold text-red-600'>
//                 {product?.discount_percent}% off
//             </span>
//         )}
//     </div>
// );

// const SpecLines = ({ product, max = 3 }) => {
//     const attrs = (product?.attribute_values || []).slice(0, max);
//     if (attrs.length === 0) return null;
//     return (
//         <ul className='text-xs text-gray-500 space-y-0.5 mb-2'>
//             {attrs.map((attr, i) => (
//                 <li key={i} className='truncate'>
//                     <span className='text-gray-400'>{attr?.attribute_name}: </span>{attr?.value}
//                 </li>
//             ))}
//         </ul>
//     );
// };

// const SpecListLayout = ({ product, viewMode = 'grid' }) => {

//     const addToCart = useCartStore(state => state.addToCart);
//     const [qty, setQty] = useState(1);

//     const mainImage = product?.images?.find(img => img.is_main)?.image || product?.images?.[0]?.image;

//     const handleAddToCart = (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         addToCart?.(product, qty);
//     };

//     if (viewMode === 'list') {
//         return (
//             <div className='group relative flex gap-4 py-4'>
//                 <Link to={`/product/${product.product_slug}/?variant=${product.uid}`} className='relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center'>
//                     <Badges product={product} />
//                     <img
//                         src={mainImage}
//                         alt={product.product_name}
//                         className='max-w-[80%] max-h-[80%] w-full object-contain'
//                         loading='lazy'
//                         onError={(e) => { e.target.src = 'https://placehold.co/400x400/F7F7F8/C7C3BA?text=No+Image'; }}
//                     />
//                 </Link>

//                 <div className='flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2'>
//                     <div className='flex-1 min-w-0'>
//                         <span className='text-mobile-2 text-gray-400 uppercase tracking-wide'>{product?.primary_category}</span>
//                         <Link to={`/product/${product.product_slug}/?variant=${product.uid}`}>
//                             <h2 className='text-sm sm:text-base font-semibold text-gray-900 leading-snug mb-1 hover:text-primary-600 transition-colors line-clamp-2'>
//                                 {product.product_name}
//                             </h2>
//                         </Link>
//                         <RatingRow product={product} />
//                         <SpecLines product={product} max={3} />
//                     </div>

//                     <div className='flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-2 shrink-0'>
//                         <div className='absolute top-4 right-0 sm:static'>
//                             <WishlistButton productId={product?.uid} />
//                         </div>
//                         <PriceRow product={product} size='lg' />
//                         <div className='flex items-center gap-2'>
//                             <QtyStepper qty={qty} setQty={setQty} />
//                             <button
//                                 onClick={handleAddToCart}
//                                 className='w-9 cursor-pointer h-9 flex items-center justify-center rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors shrink-0'
//                                 aria-label="Add to cart"
//                             >
//                                 <FaCartShopping className='text-sm' />
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="group relative flex flex-col">

//             <div className='absolute top-2 right-2 z-5'>
//                 <WishlistButton productId={product?.uid} />
//             </div>

//             <Link to={`/product/${product.product_slug}/?variant=${product.uid}`} className="flex flex-col grow">

//                 <div className='relative h-36 sm:h-44 md:h-48 xl:h-52 flex items-center justify-center bg-gray-50 rounded-lg mb-3 overflow-hidden'>
//                     <Badges product={product} />
//                     <img
//                         src={mainImage}
//                         alt={product.product_name}
//                         className="max-w-[72%] max-h-[72%] h-full object-contain transition-transform duration-300 group-hover:scale-105"
//                         loading='lazy'
//                         onError={(e) => { e.target.src = 'https://placehold.co/500x500/F7F7F8/C7C3BA?text=No+Image'; }}
//                     />
//                 </div>

//                 <span className="text-mobile-1 sm:text-mobile-2 text-gray-400 uppercase tracking-wide mb-1">
//                     {product?.primary_category}
//                 </span>

//                 <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-1.5 leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">
//                     {product.product_name}
//                 </h2>

//                 <RatingRow product={product} />

//                 <div className='hidden md:block'>
//                     <SpecLines product={product} max={2} />
//                 </div>

//                 <div className='mt-auto'>
//                     <PriceRow product={product} />
//                 </div>
//             </Link>

//             <div className='flex items-center justify-between gap-2 mt-3'>
//                 <QtyStepper qty={qty} setQty={setQty} />
//                 <button
//                     onClick={handleAddToCart}
//                     className='flex-1 cursor-pointer flex items-center justify-center gap-1.5 h-9 rounded-full bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors'
//                 >
//                     <FaCartShopping className='text-xs' /> Add
//                 </button>
//             </div>
//         </div>
//     )
// }

// export default SpecListLayout;










import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { formatPriceINR } from '../../utils/formatPriceINR';
import { FaStar } from 'react-icons/fa';
import { FaMinus, FaPlus, FaCartShopping, FaBoxOpen } from 'react-icons/fa6';
import WishlistButton from '../WishlistButton';
import { useCartStore } from '../../store/cartStore';

const isNewProduct = (createdAt) => {
    if (!createdAt) return false;
    const diffDays = (new Date() - new Date(createdAt)) / (1000 * 60 * 60 * 24);
    return diffDays <= 7;
};

// Defaults to "in stock" when stock_qty is missing entirely, so we never
// falsely flag something as unavailable just because a field wasn't sent.
const isOutOfStock = (product) => (product?.stock_qty ?? 1) <= 0;

const QtyStepper = ({ qty, setQty }) => (
    <div className='flex items-center h-9 border border-gray-200 rounded-full text-gray-700 shrink-0' onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
        <button
            onClick={() => setQty(q => Math.max(1, q - 1))}
            className='cursor-pointer w-9 h-full flex items-center justify-center hover:text-primary-600'
            aria-label="Decrease quantity"
        >
            <FaMinus className='text-9px' />
        </button>
        <span className='w-5 text-center text-xs font-medium'>{qty}</span>
        <button
            onClick={() => setQty(q => q + 1)}
            className='cursor-pointer w-9 h-full flex items-center justify-center hover:text-primary-600'
            aria-label="Increase quantity"
        >
            <FaPlus className='text-9px' />
        </button>
    </div>
);

const Badges = ({ product, className = '' }) => (
    <div className={`absolute z-5 flex items-start justify-between inset-x-2 top-2 pointer-events-none ${className}`}>
        {product?.discount_percent > 0 ? (
            <span className='bg-red-600 text-white text-mobile-1 font-semibold px-2 py-0.5 rounded-sm'>Sale</span>
        ) : <span />}
        {isNewProduct(product?.created_at) && (
            <span className='bg-gray-900 text-white text-mobile-1 font-semibold px-2 py-0.5 rounded-sm'>New</span>
        )}
    </div>
);

// Sits over the product image -- dims/greys it out and centers an
// "OUT OF STOCK" tag, matching the Flipkart/Amazon convention of making
// the image itself read as unavailable rather than relying only on the
// button state below it (which can be scrolled past/missed).
const OutOfStockOverlay = () => (
    <div className='absolute inset-0 z-6 flex items-center justify-center bg-white/55'>
        <span className='bg-gray-900/85 text-white text-[10px] sm:text-mobile-1 font-bold uppercase tracking-wider px-2.5 py-1 rounded-full'>
            Out of Stock
        </span>
    </div>
);

const RatingRow = ({ product }) => (
    product?.rating > 0 ? (
        <div className='flex items-center gap-1.5 mb-1.5'>
            <div className='flex gap-0.5'>
                {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={`text-mobile-2 ${i < Math.round(product.rating) ? 'text-amber-400' : 'text-gray-200'}`} />
                ))}
            </div>
            <span className='text-xs text-gray-400'>{product.rating.toFixed(1)}{product?.review_count ? ` · ${product.review_count} reviews` : ''}</span>
        </div>
    ) : null
);

const PriceRow = ({ product, size = 'base' }) => (
    <div className='flex items-baseline gap-2 flex-wrap'>
        <span className={`font-bold text-gray-900 ${size === 'lg' ? 'text-xl' : 'text-md sm:text-base'}`}>
            {formatPriceINR(Math.trunc(product?.price))}
        </span>
        {product?.mrp > product?.price && (
            <span className='text-xs text-gray-400 line-through'>
                {formatPriceINR(Math.trunc(product?.mrp))}
            </span>
        )}
        {product?.discount_percent > 0 && (
            <span className='text-xs font-semibold text-red-600'>
                {product?.discount_percent}% off
            </span>
        )}
    </div>
);

const SpecLines = ({ product, max = 3 }) => {
    const attrs = (product?.attribute_values || []).slice(0, max);
    if (attrs.length === 0) return null;
    return (
        <ul className='text-xs text-gray-500 space-y-0.5 mb-2'>
            {attrs.map((attr, i) => (
                <li key={i} className='truncate'>
                    <span className='text-gray-400'>{attr?.attribute_name}: </span>{attr?.value}
                </li>
            ))}
        </ul>
    );
};

// The action row (qty stepper + add-to-cart) at the bottom of a grid card.
// Swaps to a single disabled "Out of Stock" button, no stepper, when unavailable.
const GridActionRow = ({ product, qty, setQty, onAddToCart, outOfStock }) => {
    if (outOfStock) {
        return (
            <button
                disabled
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                className='mt-3 w-full cursor-not-allowed flex items-center justify-center gap-1.5 h-9 rounded-full bg-gray-100 text-gray-400 text-xs font-semibold'
            >
                <FaBoxOpen className='text-xs' /> Out of Stock
            </button>
        );
    }
    return (
        <div className='flex items-center justify-between gap-2 mt-3'>
            <QtyStepper qty={qty} setQty={setQty} />
            <button
                onClick={onAddToCart}
                className='flex-1 cursor-pointer flex items-center justify-center gap-1.5 h-9 rounded-full bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors'
            >
                <FaCartShopping className='text-xs' /> Add
            </button>
        </div>
    );
};

// Same idea for the list layout's right-side action cluster.
const ListActionRow = ({ product, qty, setQty, onAddToCart, outOfStock }) => {
    if (outOfStock) {
        return (
            <span className='flex items-center gap-1.5 text-xs font-semibold text-gray-400'>
                <FaBoxOpen className='text-xs' /> Out of Stock
            </span>
        );
    }
    return (
        <div className='flex items-center gap-2'>
            <QtyStepper qty={qty} setQty={setQty} />
            <button
                onClick={onAddToCart}
                className='w-9 cursor-pointer h-9 flex items-center justify-center rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors shrink-0'
                aria-label="Add to cart"
            >
                <FaCartShopping className='text-sm' />
            </button>
        </div>
    );
};

const SpecListLayout = ({ product, viewMode = 'grid' }) => {

    const addToCart = useCartStore(state => state.addToCart);
    const [qty, setQty] = useState(1);

    const mainImage = product?.images?.find(img => img.is_main)?.image || product?.images?.[0]?.image;
    const outOfStock = isOutOfStock(product);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (outOfStock) return;
        addToCart?.(product, qty);
    };

    if (viewMode === 'list') {
        return (
            <div className='group relative flex gap-4 py-4'>
                <Link to={`/product/${product.product_slug}/?variant=${product.uid}`} className='relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center'>
                    {/* Out-of-stock takes visual priority over Sale/New badges --
                        promoting a discount on something you can't buy is confusing. */}
                    {outOfStock ? <OutOfStockOverlay /> : <Badges product={product} />}
                    <img
                        src={mainImage}
                        alt={product.product_name}
                        className={`max-w-[80%] max-h-[80%] w-full object-contain ${outOfStock ? 'grayscale opacity-70' : ''}`}
                        loading='lazy'
                        onError={(e) => { e.target.src = 'https://placehold.co/400x400/F7F7F8/C7C3BA?text=No+Image'; }}
                    />
                </Link>

                <div className='flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2'>
                    <div className='flex-1 min-w-0'>
                        <span className='text-mobile-2 text-gray-400 uppercase tracking-wide'>{product?.primary_category}</span>
                        <Link to={`/product/${product.product_slug}/?variant=${product.uid}`}>
                            <h2 className='text-sm sm:text-base font-semibold text-gray-900 leading-snug mb-1 hover:text-primary-600 transition-colors line-clamp-2'>
                                {product.product_name}
                            </h2>
                        </Link>
                        <RatingRow product={product} />
                        <SpecLines product={product} max={3} />
                    </div>

                    <div className='flex sm:flex-col items-start sm:items-end justify-between sm:justify-start gap-2 shrink-0'>
                        <div className='absolute top-4 right-0 sm:static'>
                            <WishlistButton productId={product?.uid} />
                        </div>
                        <PriceRow product={product} size='lg' />
                        <ListActionRow product={product} qty={qty} setQty={setQty} onAddToCart={handleAddToCart} outOfStock={outOfStock} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`group relative flex flex-col ${outOfStock ? 'opacity-90' : ''}`}>

            <div className='absolute top-2 right-2 z-5'>
                <WishlistButton productId={product?.uid} />
            </div>

            <Link to={`/product/${product.product_slug}/?variant=${product.uid}`} className="flex flex-col grow">

                <div className='relative h-36 sm:h-44 md:h-48 xl:h-52 flex items-center justify-center bg-gray-50 rounded-lg mb-3 overflow-hidden'>
                    {outOfStock ? <OutOfStockOverlay /> : <Badges product={product} />}
                    <img
                        src={mainImage}
                        alt={product.product_name}
                        className={`max-w-[72%] max-h-[72%] h-full object-contain transition-transform duration-300 ${outOfStock ? 'grayscale opacity-70' : 'group-hover:scale-105'}`}
                        loading='lazy'
                        onError={(e) => { e.target.src = 'https://placehold.co/500x500/F7F7F8/C7C3BA?text=No+Image'; }}
                    />
                </div>

                <span className="text-mobile-1 sm:text-mobile-2 text-gray-400 uppercase tracking-wide mb-1">
                    {product?.primary_category}
                </span>

                <h2 className="text-xs sm:text-sm font-semibold text-gray-900 mb-1.5 leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {product.product_name}
                </h2>

                <RatingRow product={product} />

                <div className='hidden md:block'>
                    <SpecLines product={product} max={2} />
                </div>

                <div className='mt-auto'>
                    <PriceRow product={product} />
                </div>
            </Link>

            <GridActionRow product={product} qty={qty} setQty={setQty} onAddToCart={handleAddToCart} outOfStock={outOfStock} />
        </div>
    )
}

export default SpecListLayout;