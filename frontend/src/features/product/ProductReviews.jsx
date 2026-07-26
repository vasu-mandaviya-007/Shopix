

// import React, { useState } from 'react';
// import { Rating, Button, TextField, Avatar, LinearProgress, FormControl, Select, MenuItem } from '@mui/material';
// import { FaUserCircle } from 'react-icons/fa';
// import { ImSpinner3 } from 'react-icons/im';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { useAuthStore } from '../../store/authStore';
// import { addProductReview, getProductReview } from '../../api/productApi';

// const ProductReviews = ({ productId, onReviewAdded }) => {
//     const user = useAuthStore(state => state.user);
//     const navigate = useNavigate();
//     const queryClient = useQueryClient();

//     const [sortBy, setSortBy] = useState('newest');
//     const [rating, setRating] = useState(0);
//     const [comment, setComment] = useState('');

//     const {
//         data,
//         isLoading,
//         isError,
//         hasNextPage,
//         isFetchingNextPage,
//         fetchNextPage,
//     } = useInfiniteQuery({
//         queryKey: ['productReviews', productId, sortBy],
//         queryFn: ({ pageParam = 1 }) => getProductReview(productId, pageParam, sortBy),
//         getNextPageParam: (lastPage, allPages) =>
//             lastPage.has_next ? allPages.length + 1 : undefined,
//         enabled: !!productId,
//     });

//     const reviews = data?.pages.flatMap((p) => p.reviews || []) ?? [];
//     const lastPage = data?.pages[data.pages.length - 1];
//     const stats = {
//         average: lastPage?.average_rating || 0,
//         total: lastPage?.total_reviews || 0,
//         distribution: lastPage?.distribution || {},
//     };

//     const handleLoadMore = () => {
//         if (!isFetchingNextPage) fetchNextPage();
//     };

//     const reviewMutation = useMutation({
//         mutationFn: (payload) => addProductReview(productId, payload),
//         onSuccess: (data) => {
//             if (data.success) {
//                 toast.success("Review submitted successfully!");
//                 setRating(0);
//                 setComment('');
//                 queryClient.invalidateQueries({ queryKey: ['productReviews', productId] });
//                 if (onReviewAdded) onReviewAdded();
//             }
//         },
//         onError: (error) => {
//             toast.error(error.response?.data?.error || "Failed to submit review");
//         },
//     });

//     const handleSubmitReview = (e) => {
//         e.preventDefault();

//         if (!user) {
//             toast.info("Please login to write a review");
//             navigate('/login');
//             return;
//         }
//         if (rating === 0) {
//             toast.error("Please select a star rating");
//             return;
//         }

//         reviewMutation.mutate({ rating, comment: comment.trim() });
//     };

//     return (
//         <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 sm:p-6 md:p-8 mt-8">
//             <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Customer Reviews</h2>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

//                 {/* Left column: summary + write review */}
//                 <div className="lg:col-span-4 flex flex-col gap-6">

//                     <div className="bg-gray-50 rounded-lg p-5 text-center flex flex-col items-center justify-center border border-gray-200">
//                         <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900">
//                             {Number(stats.average || 0).toFixed(1)}
//                         </h3>
//                         <Rating value={Number(stats.average || 0)} precision={0.5} readOnly size="large" className="my-2" />
//                         <p className="text-sm text-gray-500 font-medium">
//                             Based on {stats.total || 0} {stats.total === 1 ? 'review' : 'reviews'}
//                         </p>
//                     </div>

//                     <div className="space-y-2 mt-4">
//                         {[5, 4, 3, 2, 1].map((star) => {
//                             const count = stats.distribution?.[`star${star}`] || 0;
//                             const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;

//                             return (
//                                 <div key={star} className="flex items-center gap-3 text-sm text-gray-600">
//                                     <span className="w-10 text-right">{star} Star</span>
//                                     <LinearProgress
//                                         variant="determinate"
//                                         value={percentage}
//                                         className="flex-1 h-2! rounded-full!"
//                                         sx={{ backgroundColor: '#e5e7eb', '& .MuiLinearProgress-bar': { backgroundColor: '#facc15' } }}
//                                     />
//                                     <span className="w-8 text-right text-xs text-gray-400">{count}</span>
//                                 </div>
//                             );
//                         })}
//                     </div>

//                     <div className="mt-2">
//                         <h3 className="text-base font-bold text-gray-800 mb-3">Write a Review</h3>
//                         <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
//                             <div>
//                                 <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Your Rating *</p>
//                                 <Rating
//                                     name="product-rating"
//                                     value={rating}
//                                     onChange={(event, newValue) => setRating(newValue)}
//                                     size="large"
//                                 />
//                             </div>

//                             <TextField
//                                 placeholder="What did you like or dislike about this product?"
//                                 multiline
//                                 rows={3}
//                                 value={comment}
//                                 onChange={(e) => setComment(e.target.value)}
//                                 variant="outlined"
//                                 fullWidth
//                                 size="small"
//                                 sx={{ '& .MuiInputBase-root': { fontSize: '14px' } }}
//                             />

//                             <Button
//                                 type="submit"
//                                 variant="contained"
//                                 color="primary"
//                                 disabled={reviewMutation.isPending}
//                                 className="py-2.5! shadow-none! capitalize! font-semibold!"
//                             >
//                                 {reviewMutation.isPending ? <ImSpinner3 className="animate-spin text-lg" /> : "Submit Review"}
//                             </Button>
//                         </form>
//                     </div>
//                 </div>

//                 {/* Right column: review list */}
//                 <div className="lg:col-span-8 flex flex-col">

//                     <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
//                         <h3 className="font-bold text-gray-800">All Reviews</h3>
//                         <FormControl size="small" sx={{ minWidth: 150 }}>
//                             <Select
//                                 value={sortBy}
//                                 onChange={(e) => setSortBy(e.target.value)}
//                                 className="bg-gray-50 text-sm font-medium"
//                                 disabled={isLoading}
//                             >
//                                 <MenuItem value="newest">Most Recent</MenuItem>
//                                 <MenuItem value="highest">Highest Rated</MenuItem>
//                                 <MenuItem value="lowest">Lowest Rated</MenuItem>
//                             </Select>
//                         </FormControl>
//                     </div>

//                     <div className="space-y-6">

//                         {isLoading ? (
//                             <div className="flex flex-col items-center justify-center py-16 text-gray-500">
//                                 <ImSpinner3 className="animate-spin text-4xl text-blue-600 mb-4" />
//                                 <p className="text-sm">Loading reviews...</p>
//                             </div>

//                         ) : isError ? (

//                             <div className="text-center py-12 text-red-500 bg-red-50 rounded-lg border border-dashed">
//                                 Reviews load nahi ho paayi. Dobara try karein.
//                             </div>

//                         ) : reviews.length === 0 ? (

//                             <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
//                                 No reviews yet. Be the first to review!
//                             </div>

//                         ) : (

//                             reviews.map((rev, i) => (
//                                 <div
//                                     key={rev.id ?? i}
//                                     className="border-b border-gray-100 pb-6 flex gap-4 last:border-0 transition-colors hover:bg-gray-50/60 rounded-lg -mx-2 px-2"
//                                 >
//                                     <Avatar src={rev?.user_profile_pic} sx={{ width: 44, height: 44 }}>
//                                         {!rev?.user_profile_pic && <FaUserCircle className="text-2xl text-gray-400" />}
//                                     </Avatar>
//                                     <div className="flex-1">
//                                         <div className="flex justify-between items-center mb-1">
//                                             <h5 className="font-bold text-gray-900">{rev.user_name}</h5>
//                                             <span className="text-xs text-gray-400 font-medium">
//                                                 {new Date(rev.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
//                                             </span>
//                                         </div>
//                                         <Rating value={rev.rating} readOnly size="small" className="mb-2" />
//                                         {rev.comment ? (
//                                             <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{rev.comment}</p>
//                                         ) : (
//                                             <p className="text-sm text-gray-400 italic">No comment added.</p>
//                                         )}
//                                     </div>
//                                 </div>
//                             ))

//                         )}

//                         {!isLoading && hasNextPage && (
//                             <div className="text-center pt-4">
//                                 <Button
//                                     variant="outlined"
//                                     onClick={handleLoadMore}
//                                     disabled={isFetchingNextPage}
//                                     className="rounded-full! px-8! font-bold!"
//                                 >
//                                     {isFetchingNextPage ? (
//                                         <>
//                                             <ImSpinner3 className="animate-spin text-xl mr-2" /> Loading...
//                                         </>
//                                     ) : "Load More"}
//                                 </Button>
//                             </div>
//                         )}
//                     </div>

//                 </div>

//             </div>

//         </div>

//     );

// };

// export default ProductReviews;










// import React, { useState } from 'react';
// import { Rating, Button, TextField, Avatar } from '@mui/material';
// import { FaUserCircle } from 'react-icons/fa';
// import { ImSpinner3 } from 'react-icons/im';
// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { useAuthStore } from '../../store/authStore';
// import { addProductReview, getProductReview } from '../../api/productApi';

// // Backend might send distribution keys in different shapes (star5, 5, 5_star, rating_5...).
// // This tries the common ones so the bars never silently show 0.
// const getStarCount = (distribution, star) => {
//     if (!distribution) return 0;
//     const candidates = [
//         `star${star}`,
//         `${star}`,
//         `${star}_star`,
//         `rating_${star}`,
//         `star_${star}`,
//     ];
//     for (const key of candidates) {
//         if (distribution[key] !== undefined) return Number(distribution[key]) || 0;
//     }
//     return 0;
// };

// const SORT_OPTIONS = [
//     { label: 'Latest', value: 'newest' },
//     { label: 'Positive', value: 'highest' },
//     { label: 'Negative', value: 'lowest' },
// ];

// const ProductReviews = ({ productId, onReviewAdded }) => {
//     const user = useAuthStore(state => state.user);
//     const navigate = useNavigate();
//     const queryClient = useQueryClient();

//     const [sortBy, setSortBy] = useState('newest');
//     const [rating, setRating] = useState(0);
//     const [comment, setComment] = useState('');

//     const {
//         data,
//         isLoading,
//         isError,
//         hasNextPage,
//         isFetchingNextPage,
//         fetchNextPage,
//     } = useInfiniteQuery({
//         queryKey: ['productReviews', productId, sortBy],
//         queryFn: ({ pageParam = 1 }) => getProductReview(productId, pageParam, sortBy),
//         getNextPageParam: (lastPage, allPages) =>
//             lastPage.has_next ? allPages.length + 1 : undefined,
//         enabled: !!productId,
//     });

//     const reviews = data?.pages.flatMap((p) => p.reviews || []) ?? [];
//     const lastPage = data?.pages[data.pages.length - 1];
//     const stats = {
//         average: lastPage?.average_rating || 0,
//         total: lastPage?.total_reviews || 0,
//         distribution: lastPage?.distribution || {},
//     };

//     const handleLoadMore = () => {
//         if (!isFetchingNextPage) fetchNextPage();
//     };

//     const reviewMutation = useMutation({
//         mutationFn: (payload) => addProductReview(productId, payload),
//         onSuccess: (data) => {
//             if (data.success) {
//                 toast.success("Review submitted successfully!");
//                 setRating(0);
//                 setComment('');
//                 queryClient.invalidateQueries({ queryKey: ['productReviews', productId] });
//                 if (onReviewAdded) onReviewAdded();
//             }
//         },
//         onError: (error) => {
//             toast.error(error.response?.data?.error || "Failed to submit review");
//         },
//     });

//     const handleSubmitReview = (e) => {
//         e.preventDefault();

//         if (!user) {
//             toast.info("Please login to write a review");
//             navigate('/login');
//             return;
//         }
//         if (rating === 0) {
//             toast.error("Please select a star rating");
//             return;
//         }

//         reviewMutation.mutate({ rating, comment: comment.trim() }); 
//     };

//     return (
//         <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 sm:p-6 md:p-8 mt-8">
//             <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Ratings &amp; Reviews</h2>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

//                 {/* Left column: summary + write review */}
//                 <div className="lg:col-span-4 flex flex-col gap-6">

//                     <div className="flex items-center gap-6 bg-gray-50 rounded-lg p-5 border border-gray-200">
//                         <div className="flex flex-col items-center shrink-0">
//                             <div className="flex items-center gap-1.5 bg-green-600 text-white text-lg font-bold px-2.5 py-1 rounded-md">
//                                 {Number(stats.average || 0).toFixed(1)}
//                                 <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
//                             </div>
//                             <p className="text-xs text-gray-500 font-medium mt-2 text-center">
//                                 {stats.total || 0} {stats.total === 1 ? 'Rating' : 'Ratings'}
//                             </p>
//                         </div>

//                         <div className="flex-1 space-y-1.5">
//                             {[5, 4, 3, 2, 1].map((star) => {
//                                 const count = getStarCount(stats.distribution, star);
//                                 const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;

//                                 return (
//                                     <div key={star} className="flex items-center gap-2 text-xs text-gray-600">
//                                         <span className="w-3 text-right font-medium">{star}</span>
//                                         <svg width="10" height="10" viewBox="0 0 24 24" fill="#facc15"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
//                                         <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
//                                             <div
//                                                 className="h-full bg-green-500 rounded-full transition-all duration-500"
//                                                 style={{ width: `${percentage}%` }}
//                                             />
//                                         </div>
//                                         <span className="w-6 text-right text-[11px] text-gray-400">{count}</span>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     <div className="mt-2">
//                         <h3 className="text-base font-bold text-gray-800 mb-3">Write a Review</h3>
//                         <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
//                             <div>
//                                 <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Your Rating *</p>
//                                 <Rating
//                                     name="product-rating"
//                                     value={rating}
//                                     onChange={(event, newValue) => setRating(newValue)}
//                                     size="large"
//                                 />
//                             </div>

//                             <TextField
//                                 placeholder="What did you like or dislike about this product?"
//                                 multiline
//                                 rows={3}
//                                 value={comment}
//                                 onChange={(e) => setComment(e.target.value)}
//                                 variant="outlined"
//                                 fullWidth
//                                 size="small"
//                                 sx={{ '& .MuiInputBase-root': { fontSize: '14px' } }}
//                             />

//                             <Button
//                                 type="submit"
//                                 variant="contained"
//                                 color="primary"
//                                 disabled={reviewMutation.isPending}
//                                 className="py-2.5! shadow-none! capitalize! font-semibold!"
//                             >
//                                 {reviewMutation.isPending ? <ImSpinner3 className="animate-spin text-lg" /> : "Submit Review"}
//                             </Button>
//                         </form>
//                     </div>
//                 </div>

//                 {/* Right column: review list */}
//                 <div className="lg:col-span-8 flex flex-col">

//                     <div className="mb-6 pb-4 border-b border-gray-100">
//                         <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2.5">User reviews sorted by</p>
//                         <div className="flex flex-wrap gap-2">
//                             {SORT_OPTIONS.map((opt) => {
//                                 const active = sortBy === opt.value;
//                                 return (
//                                     <button
//                                         key={opt.value}
//                                         type="button"
//                                         onClick={() => setSortBy(opt.value)}
//                                         disabled={isLoading}
//                                         className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors disabled:opacity-60
//                                             ${active
//                                                 ? 'border-blue-600 text-blue-600 bg-blue-50'
//                                                 : 'border-gray-300 text-gray-700 hover:border-gray-400 bg-white'
//                                             }`}
//                                     >
//                                         {opt.label}
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     <div className="space-y-6">

//                         {isLoading ? (
//                             <div className="flex flex-col items-center justify-center py-16 text-gray-500">
//                                 <ImSpinner3 className="animate-spin text-4xl text-blue-600 mb-4" />
//                                 <p className="text-sm">Loading reviews...</p>
//                             </div>

//                         ) : isError ? (

//                             <div className="text-center py-12 text-red-500 bg-red-50 rounded-lg border border-dashed">
//                                 Reviews load nahi ho paayi. Dobara try karein.
//                             </div>

//                         ) : reviews.length === 0 ? (

//                             <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
//                                 No reviews yet. Be the first to review!
//                             </div>

//                         ) : (

//                             reviews.map((rev, i) => (
//                                 <div
//                                     key={rev.id ?? i}
//                                     className="border-b border-gray-100 pb-6 flex gap-4 last:border-0 transition-colors hover:bg-gray-50/60 rounded-lg -mx-2 px-2"
//                                 >
//                                     <Avatar src={rev?.user_profile_pic} sx={{ width: 44, height: 44 }}>
//                                         {!rev?.user_profile_pic && <FaUserCircle className="text-2xl text-gray-400" />}
//                                     </Avatar>
//                                     <div className="flex-1">
//                                         <div className="flex justify-between items-center mb-1">
//                                             <h5 className="font-bold text-gray-900">{rev.user_name}</h5>
//                                             <span className="text-xs text-gray-400 font-medium">
//                                                 {new Date(rev.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
//                                             </span>
//                                         </div>
//                                         <div className="flex items-center gap-1.5 mb-2">
//                                             <span className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
//                                                 {rev.rating}
//                                                 <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
//                                             </span>
//                                         </div>
//                                         {rev.comment ? (
//                                             <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{rev.comment}</p>
//                                         ) : (
//                                             <p className="text-sm text-gray-400 italic">No comment added.</p>
//                                         )}
//                                     </div>
//                                 </div>
//                             ))

//                         )}

//                         {!isLoading && hasNextPage && (
//                             <div className="text-center pt-4">
//                                 <Button
//                                     variant="outlined"
//                                     onClick={handleLoadMore}
//                                     disabled={isFetchingNextPage}
//                                     className="rounded-full! px-8! font-bold!"
//                                 >
//                                     {isFetchingNextPage ? (
//                                         <>
//                                             <ImSpinner3 className="animate-spin text-xl mr-2" /> Loading...
//                                         </>
//                                     ) : "Load More"}
//                                 </Button>
//                             </div>
//                         )}
//                     </div>

//                 </div>

//             </div>

//         </div>

//     );

// };

// export default ProductReviews;










import React, { useState, useRef, useCallback } from 'react';
import { Rating, Button, TextField, Avatar } from '@mui/material';
import { FaUserCircle } from 'react-icons/fa';
import { ImSpinner3 } from 'react-icons/im';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../../store/authStore';
import { addProductReview, getProductReview } from '../../api/productApi';

// Backend might send distribution keys in different shapes (star5, 5, 5_star, rating_5...).
// This tries the common ones so the bars never silently show 0.
const getStarCount = (distribution, star) => {
    if (!distribution) return 0;
    const candidates = [
        `star${star}`,
        `${star}`,
        `${star}_star`,
        `rating_${star}`,
        `star_${star}`,
    ];
    for (const key of candidates) {
        if (distribution[key] !== undefined) return Number(distribution[key]) || 0;
    }
    return 0;
};

const SORT_OPTIONS = [
    { label: 'Latest', value: 'newest' },
    { label: 'Positive', value: 'highest' },
    { label: 'Negative', value: 'lowest' },
];

const ProductReviews = ({ productId, onReviewAdded }) => {
    const user = useAuthStore(state => state.user);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [sortBy, setSortBy] = useState('newest');
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [ratingError, setRatingError] = useState('');

    const {
        data,
        isLoading,
        isError,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    } = useInfiniteQuery({
        queryKey: ['productReviews', productId, sortBy],
        queryFn: ({ pageParam = 1 }) => getProductReview(productId, pageParam, sortBy),
        getNextPageParam: (lastPage, allPages) =>
            lastPage.has_next ? allPages.length + 1 : undefined,
        enabled: !!productId,
    });

    const reviews = data?.pages.flatMap((p) => p.reviews || []) ?? [];
    const lastPage = data?.pages[data.pages.length - 1];
    const stats = {
        average: lastPage?.average_rating || 0,
        total: lastPage?.total_reviews || 0,
        distribution: lastPage?.distribution || {},
    };

    // Sentinel element ke viewport me aate hi agla page load ho jaata hai.
    const observerRef = useRef(null);
    const sentinelRef = useCallback((node) => {
        if (isFetchingNextPage) return;
        if (observerRef.current) observerRef.current.disconnect();

        observerRef.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasNextPage) {
                fetchNextPage();
            }
        }, { rootMargin: '200px' }); // thoda pehle hi trigger ho jaaye, scroll smooth lage

        if (node) observerRef.current.observe(node);
    }, [isFetchingNextPage, hasNextPage, fetchNextPage]);

    const reviewMutation = useMutation({
        mutationFn: (payload) => addProductReview(productId, payload),
        onSuccess: (data) => {
            if (data.success) {
                toast.success("Review submitted successfully!");
                setRating(0);
                setComment('');
                queryClient.invalidateQueries({ queryKey: ['productReviews', productId] });
                if (onReviewAdded) onReviewAdded();
            }
        },
        onError: (error) => {
            toast.error(error.response?.data?.error || "Failed to submit review");
        },
    });

    const handleSubmitReview = (e) => {
        e.preventDefault();

        if (!user) {
            toast.info("Please login to write a review");
            navigate('/login');
            return;
        }

        if (rating === 0) {
            setRatingError("Please select a star rating");
            return;
        }
        setRatingError('');

        reviewMutation.mutate({ rating, comment: comment.trim() });
    };

    return (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 sm:p-6 md:p-8 mt-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Ratings &amp; Reviews</h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

                {/* Left column: summary + write review */}
                <div className="lg:col-span-4 flex flex-col gap-6">

                    <div className="flex items-center gap-6 bg-gray-50 rounded-lg p-5 border border-gray-200">
                        <div className="flex flex-col items-center shrink-0">
                            <div className="flex items-center gap-1.5 bg-green-600 text-white text-lg font-bold px-2.5 py-1 rounded-md">
                                {Number(stats.average || 0).toFixed(1)}
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                            </div>
                            <p className="text-xs text-gray-500 font-medium mt-2 text-center">
                                {stats.total || 0} {stats.total === 1 ? 'Rating' : 'Ratings'}
                            </p>
                        </div>

                        <div className="flex-1 space-y-1.5">
                            {[5, 4, 3, 2, 1].map((star) => {
                                const count = getStarCount(stats.distribution, star);
                                const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;

                                return (
                                    <div key={star} className="flex items-center gap-2 text-xs text-gray-600">
                                        <span className="w-3 text-right font-medium">{star}</span>
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="#facc15"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-green-500 rounded-full transition-all duration-500"
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                        <span className="w-6 text-right text-mobile-2 text-gray-400">{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-2">
                        <h3 className="text-base font-bold text-gray-800 mb-3">Write a Review</h3>
                        <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-1">Your Rating *</p>
                                <Rating
                                    name="product-rating"
                                    value={rating}
                                    onChange={(event, newValue) => {
                                        setRating(newValue);
                                        if (newValue) setRatingError('');
                                    }}
                                    size="large"
                                />
                                {ratingError && (
                                    <p className="text-xs text-red-500 font-medium mt-1">{ratingError}</p>
                                )}
                            </div>

                            <TextField
                                placeholder="What did you like or dislike about this product?"
                                multiline
                                rows={3}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                variant="outlined"
                                fullWidth
                                size="small"
                                sx={{ '& .MuiInputBase-root': { fontSize: '14px' } }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                disabled={reviewMutation.isPending}
                                className="py-2.5! shadow-none! capitalize! font-semibold!"
                            >
                                {reviewMutation.isPending ? <ImSpinner3 className="animate-spin text-lg" /> : "Submit Review"}
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Right column: review list */}
                <div className="lg:col-span-8 flex flex-col">

                    <div className="mb-6 pb-4 border-b border-gray-100">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2.5">User reviews sorted by</p>
                        <div className="flex flex-wrap gap-2">
                            {SORT_OPTIONS.map((opt) => {
                                const active = sortBy === opt.value;
                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => setSortBy(opt.value)}
                                        disabled={isLoading}
                                        className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors disabled:opacity-60
                                            ${active
                                                ? 'border-blue-600 text-blue-600 bg-blue-50'
                                                : 'border-gray-300 text-gray-700 hover:border-gray-400 bg-white'
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="space-y-6">

                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                                <ImSpinner3 className="animate-spin text-4xl text-blue-600 mb-4" />
                                <p className="text-sm">Loading reviews...</p>
                            </div>

                        ) : isError ? (

                            <div className="text-center py-12 text-red-500 bg-red-50 rounded-lg border border-dashed">
                                Reviews load nahi ho paayi. Dobara try karein.
                            </div>

                        ) : reviews.length === 0 ? (

                            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
                                No reviews yet. Be the first to review!
                            </div>

                        ) : (

                            reviews.map((rev, i) => (
                                <div
                                    key={rev.id ?? i}
                                    className="border-b border-gray-100 pb-6 flex gap-4 last:border-0 transition-colors hover:bg-gray-50/60 rounded-lg -mx-2 px-2"
                                >
                                    <Avatar src={rev?.user_profile_pic} sx={{ width: 44, height: 44 }}>
                                        {!rev?.user_profile_pic && <FaUserCircle className="text-2xl text-gray-400" />}
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <h5 className="font-bold text-gray-900">{rev.user_name}</h5>
                                            <span className="text-xs text-gray-400 font-medium">
                                                {new Date(rev.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 mb-2">
                                            <span className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                                                {rev.rating}
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                            </span>
                                        </div>
                                        {rev.comment ? (
                                            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{rev.comment}</p>
                                        ) : (
                                            <p className="text-sm text-gray-400 italic">No comment added.</p>
                                        )}
                                    </div>
                                </div>
                            ))

                        )}

                        {!isLoading && hasNextPage && (
                            <div ref={sentinelRef} className="flex justify-center pt-4">
                                {isFetchingNextPage && (
                                    <ImSpinner3 className="animate-spin text-2xl text-blue-600" />
                                )}
                            </div>
                        )}
                    </div>

                </div>

            </div>

        </div>

    );

};

export default ProductReviews;