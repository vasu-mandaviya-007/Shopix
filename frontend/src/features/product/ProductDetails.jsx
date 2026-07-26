// import React, { useEffect, useMemo, useState } from 'react';
// import { Button } from '@mui/material';
// import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
// import axios from 'axios';
// import { useQuery } from '@tanstack/react-query';
// import { FaCartPlus, FaTruckFast } from 'react-icons/fa6';
// import { ImSpinner3 } from "react-icons/im";

// import ProductDetailSkeleton from './components/ProductDetailSkeleton';
// import RelatedProducts from './components/RelatedProducts.jsx';
// import ProductReviews from './ProductReviews.jsx';

// import { useCartStore } from '../../store/cartStore.js';

// import ShareModal from './components/ShareModal.jsx';
// import ProductBreadcrumb from './components/ProductBreadcrumb.jsx';
// import ProductGallery from './components/ProductGallery.jsx';
// import PriceBlock from './components/PriceBlock.jsx';
// import VariantSelector from './components/VariantSelector.jsx';
// import ProductTabs from './components/ProductTabs.jsx';

// import { getProductDetails } from '../../api/productApi.js';


// const ProductDetails = () => {

//     const cartLoading = useCartStore((state) => state.cartLoading);
//     const addToCart = useCartStore((state) => state.addToCart);

//     const navigate = useNavigate();
//     const { slug } = useParams();
//     const [searchParams, setSearchParams] = useSearchParams();

//     const [selectedVariant, setSelectedVariant] = useState(null);
//     const [activeImage, setActiveImage] = useState(null);
//     const [activeTab, setActiveTab] = useState('description');
//     const [showSharePopup, setShowSharePopup] = useState(false);
//     const [quantity, setQuantity] = useState(1);

//     const fetchProductData = async () => {
//         const data = await getProductDetails(slug);
//         return data;
//     };

//     const {
//         data: product,
//         isLoading: loading,
//         isError,
//         refetch,
//     } = useQuery({
//         queryKey: ['product', slug],
//         queryFn: fetchProductData,
//         staleTime: 60 * 1000 * 5,
//         gcTime: 60 * 1000 * 5,
//         retry: 1,
//     });

//     const { allKeys } = useMemo(() => {
//         if (!product || !product.variants) return { attributesMap: {}, allKeys: [] };
//         const keys = product.variants[0]?.attribute_values.map((attr) => attr.attribute_name) || [];
//         return { allKeys: keys };
//     }, [product]);

//     useEffect(() => {
//         if (product && product.variants) {
//             const variantFromUrl = searchParams.get('variant');
//             if (variantFromUrl && variantFromUrl !== 'undefined') {
//                 const found = product.variants.find((v) => v.uid === variantFromUrl);
//                 setSelectedVariant(found || product.product.display_variant || product.variants[0]);
//             } else {
//                 setSelectedVariant(product.product.display_variant || product.variants[0]);
//             }
//         }
//     }, [searchParams, product]);

//     useEffect(() => {
//         if (selectedVariant) {
//             const mainImg = selectedVariant?.images?.filter((img) => img.is_main);
//             if (mainImg?.length > 0) {
//                 setActiveImage(mainImg[0]?.image);
//             } else {
//                 setActiveImage(selectedVariant?.images ? selectedVariant?.images[0]?.image : null);
//             }
//         }
//         setQuantity(1);
//     }, [selectedVariant]);

//     const handleVariantChange = (variantUid) => setSearchParams({ variant: variantUid });

//     const handleBuyNow = async () => {
//         await addToCart(selectedVariant, quantity);
//         navigate('/checkout');
//     };

//     if (loading) return <ProductDetailSkeleton />;

//     if (isError || !product) {
//         return (
//             <div className="flex flex-col items-center justify-center h-64 sm:h-96 gap-2 text-slate-500">
//                 <p className="text-sm sm:text-base font-medium">Product not found</p>
//                 <p className="text-xs sm:text-sm text-slate-400">
//                     The product you're looking for may have been removed or is unavailable.
//                 </p>
//             </div>
//         );
//     }

//     return (

//         <div className="container px-5 sm:px-4 lg:px-10 mx-auto mt-4 sm:mt-6 lg:mt-8 pb-24 md:pb-8 ">

//             <ShareModal show={showSharePopup} onClose={() => setShowSharePopup(false)} />

//             <ProductBreadcrumb product={product} />

//             <div className="flex items-start flex-col md:flex-row justify-between xl:gap-16 lg:gap-10 gap-5 sm:gap-6">

//                 <ProductGallery
//                     selectedVariant={selectedVariant}
//                     activeImage={activeImage}
//                     onImageHover={setActiveImage}
//                     onShareClick={() => setShowSharePopup(true)}
//                 />

//                 <div className="w-full md:w-6/11 md:max-w-6/11">
//                     <p className="font-semibold text-primary-600 text-xs sm:text-sm uppercase tracking-wide">
//                         {product?.product?.brand}
//                     </p>

//                     <h1 className="font-bold text-base sm:text-lg xl:text-xl mt-2 sm:mt-3 leading-snug text-slate-900">
//                         {product?.product?.title}{' '}
//                         <span className="text-slate-400 font-medium text-sm sm:text-base">
//                             ({selectedVariant && selectedVariant.attribute_values.map((item) => item.value).join(' / ')})
//                         </span>
//                     </h1>

//                     <PriceBlock product={product} selectedVariant={selectedVariant} />

//                     <VariantSelector
//                         product={product}
//                         selectedVariant={selectedVariant}
//                         allKeys={allKeys}
//                         onVariantChange={handleVariantChange}
//                     />

//                     {/* Desktop / tablet action buttons */}
//                     <div className="overflow-hidden fixed md:relative bottom-0 left-0 right-0 z-30 md:z-1 bg-white border-t border-slate-200 md:border-none p-2.5 md:p-0 grid grid-cols-2 w-full gap-3">

//                         <Button
//                             startIcon={<FaCartPlus className='max-sm:text-base!' />}
//                             loading={cartLoading}
//                             loadingPosition="start"
//                             onClick={() => addToCart(selectedVariant, quantity)}
//                             variant="contained"
//                             fullWidth
//                             disableElevation
//                             sx={{
//                                 textTransform: 'none',
//                                 fontWeight: 600,
//                                 py: { xs: 1, md: 1.3 },
//                                 px: { xs: 0.5, md: 1 },
//                                 minWidth: 0,
//                                 fontSize: { xs: '0.78rem', md: '0.9rem' },
//                                 whiteSpace: 'nowrap',
//                             }}
//                         >
//                             Add to Cart
//                         </Button>

//                         <Button
//                             startIcon={<FaTruckFast className='max-sm:text-base!' />}
//                             onClick={handleBuyNow}
//                             fullWidth
//                             color='secondary'
//                             variant="contained"
//                             disableElevation
//                             sx={{
//                                 textTransform: 'none',
//                                 fontWeight: 600,
//                                 py: { xs: 1, md: 1.3 },
//                                 px: { xs: 0.5, md: 1 },
//                                 minWidth: 0,
//                                 fontSize: { xs: '0.78rem', md: '0.9rem' },
//                                 whiteSpace: 'nowrap',
//                             }}
//                         >
//                             Buy Now
//                         </Button>

//                     </div>

//                 </div>

//             </div> 

//             <ProductTabs product={product} activeTab={activeTab} onTabChange={setActiveTab} />

//             <ProductReviews productId={product.product.uid} onReviewAdded={refetch} />

//             <RelatedProducts currentProductSlug={slug} />

//         </div>
//     );
// };

// export default ProductDetails;










import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '@mui/material';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { FaCartPlus, FaTruckFast } from 'react-icons/fa6';
import { ImSpinner3 } from "react-icons/im";

import ProductDetailSkeleton from './components/ProductDetailSkeleton';
import RelatedProducts from './components/RelatedProducts.jsx';
import ProductReviews from './ProductReviews.jsx';

import { useCartStore } from '../../store/cartStore.js';

import ShareModal from './components/ShareModal.jsx';
import ProductBreadcrumb from './components/ProductBreadcrumb.jsx';
import ProductGallery from './components/ProductGallery.jsx';
import PriceBlock from './components/PriceBlock.jsx';
import VariantSelector from './components/VariantSelector.jsx';
import ProductTabs from './components/ProductTabs.jsx';
import ProductAssurance from './components/ProductAssurance.jsx';
import ProductHighlights from './components/ProductHighlights.jsx';

import { getProductDetails } from '../../api/productApi.js';


const ProductDetails = () => {

    const cartLoading = useCartStore((state) => state.cartLoading);
    const addToCart = useCartStore((state) => state.addToCart);

    const navigate = useNavigate();
    const { slug } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();

    const [selectedVariant, setSelectedVariant] = useState(null);
    const [activeImage, setActiveImage] = useState(null);
    const [activeTab, setActiveTab] = useState('description');
    const [showSharePopup, setShowSharePopup] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const fetchProductData = async () => {
        const data = await getProductDetails(slug);
        return data;
    };

    const {
        data: product,
        isLoading: loading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ['product', slug],
        queryFn: fetchProductData,
        staleTime: 60 * 1000 * 5,
        gcTime: 60 * 1000 * 5,
        retry: 1,
    });

    const { allKeys } = useMemo(() => {
        if (!product || !product.variants) return { attributesMap: {}, allKeys: [] };
        const keys = product.variants[0]?.attribute_values.map((attr) => attr.attribute_name) || [];
        return { allKeys: keys };
    }, [product]);

    useEffect(() => {
        if (product && product.variants) {
            const variantFromUrl = searchParams.get('variant');
            if (variantFromUrl && variantFromUrl !== 'undefined') {
                const found = product.variants.find((v) => v.uid === variantFromUrl);
                setSelectedVariant(found || product.product.display_variant || product.variants[0]);
            } else {
                setSelectedVariant(product.product.display_variant || product.variants[0]);
            }
        }
    }, [searchParams, product]);

    useEffect(() => {
        if (selectedVariant) {
            const mainImg = selectedVariant?.images?.filter((img) => img.is_main);
            if (mainImg?.length > 0) {
                setActiveImage(mainImg[0]?.image);
            } else {
                setActiveImage(selectedVariant?.images ? selectedVariant?.images[0]?.image : null);
            }
        }
        setQuantity(1);
    }, [selectedVariant]);

    const handleVariantChange = (variantUid) => setSearchParams({ variant: variantUid });

    const handleBuyNow = async () => {
        await addToCart(selectedVariant, quantity);
        navigate('/checkout');
    };

    if (loading) return <ProductDetailSkeleton />;

    if (isError || !product) {
        return (
            <div className="flex flex-col items-center justify-center h-64 sm:h-96 gap-2 text-slate-500">
                <p className="text-sm sm:text-base font-medium">Product not found</p>
                <p className="text-xs sm:text-sm text-slate-400">
                    The product you're looking for may have been removed or is unavailable.
                </p>
            </div>
        );
    }

    // 🔧 FIX: previously this was hardcoded as
    //   {selectedVariant && selectedVariant.attribute_values.map(...).join(' / ')}
    // wrapped in a permanent "( ... )" -- for a single-variant product
    // with no attributes at all, that renders a bare, empty "()" right
    // after the title. Only render the parenthetical when there's
    // actually something to put inside it.
    const variantLabel = selectedVariant?.attribute_values?.length > 0
        ? selectedVariant.attribute_values.map((item) => item.value).join(' / ')
        : null;

    return (

        <div className="container px-5 sm:px-4 lg:px-10 mx-auto mt-4 sm:mt-6 lg:mt-8 pb-24 md:pb-8 ">

            <ShareModal show={showSharePopup} onClose={() => setShowSharePopup(false)} />

            <ProductBreadcrumb product={product} />

            <div className="flex items-start flex-col md:flex-row justify-between xl:gap-16 lg:gap-10 gap-5 sm:gap-6">

                <ProductGallery
                    selectedVariant={selectedVariant}
                    activeImage={activeImage}
                    onImageHover={setActiveImage}
                    onShareClick={() => setShowSharePopup(true)}
                />

                <div className="w-full md:w-6/11 md:max-w-6/11">
                    <p className="font-semibold text-primary-600 text-xs sm:text-sm uppercase tracking-wide">
                        {product?.product?.brand}
                    </p>

                    <h1 className="font-bold text-base sm:text-lg xl:text-xl mt-2 sm:mt-3 leading-snug text-slate-900">
                        {product?.product?.title}
                        {variantLabel && (
                            <>
                                {' '}
                                <span className="text-slate-400 font-medium text-sm sm:text-base">
                                    ({variantLabel})
                                </span>
                            </>
                        )}
                    </h1>

                    <PriceBlock product={product} selectedVariant={selectedVariant} />

                    <VariantSelector
                        product={product}
                        selectedVariant={selectedVariant}
                        allKeys={allKeys}
                        onVariantChange={handleVariantChange}
                    />

                    <ProductAssurance />

                    <ProductHighlights staticHighlights={product?.product?.highlights} selectedVariant={selectedVariant} />

                    {/* Desktop / tablet action buttons */}
                    <div className="overflow-hidden fixed md:sticky bottom-0 left-0 right-0 z-30 md:z-1 bg-white border-t border-slate-200 md:border-none p-2.5 md:p-4 grid grid-cols-2 w-full gap-3">

                        <Button
                            startIcon={<FaCartPlus className='max-sm:text-base!' />}
                            loading={cartLoading}
                            loadingPosition="start"
                            onClick={() => addToCart(selectedVariant, quantity)}
                            variant="contained"
                            fullWidth
                            disableElevation
                            sx={{
                                textTransform: 'none',
                                fontWeight: 600,
                                py: { xs: 1, md: 1.3 },
                                px: { xs: 0.5, md: 1 },
                                minWidth: 0,
                                fontSize: { xs: '0.78rem', md: '0.9rem' },
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Add to Cart
                        </Button>

                        <Button
                            startIcon={<FaTruckFast className='max-sm:text-base!' />}
                            onClick={handleBuyNow}
                            fullWidth
                            color='secondary'
                            variant="contained"
                            disableElevation
                            sx={{
                                textTransform: 'none',
                                fontWeight: 600,
                                py: { xs: 1, md: 1.3 },
                                px: { xs: 0.5, md: 1 },
                                minWidth: 0,
                                fontSize: { xs: '0.78rem', md: '0.9rem' },
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Buy Now
                        </Button>

                    </div>

                </div>

            </div>

            <ProductTabs product={product} activeTab={activeTab} onTabChange={setActiveTab} />

            <ProductReviews productId={product.product.uid} onReviewAdded={refetch} />

            <RelatedProducts currentProductSlug={slug} />

        </div>
    );
};

export default ProductDetails;

