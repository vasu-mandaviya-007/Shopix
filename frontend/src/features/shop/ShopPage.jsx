import React from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import { FaAngleRight, FaFilter } from 'react-icons/fa6';
import { HiOutlineSquares2X2, HiOutlineListBullet, HiOutlineHome, HiChevronDown } from 'react-icons/hi2';
import { MdErrorOutline, MdTune } from 'react-icons/md';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import SpecListLayout from '../../components/layout/SpecListLayout.jsx';
import ProductListSkeleton from '../../components/skeleton/ProductListSkeleton.jsx';
import { FormControl, MenuItem, Pagination, Select, Stack } from '@mui/material';
import API_BASE_URL from '../../config/config.js';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { KeyboardArrowDown } from '@mui/icons-material';

const SORT_OPTIONS = [
    { value: '', label: 'Featured' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
];

const EXCLUDED_PARAMS = ["page", "sort", "q"];

const fetchProducts = async ({ queryKey }) => {
    const [_key, categorySlug, finalQueryString] = queryKey;
    const url = categorySlug
        ? `${API_BASE_URL}/api/products/category/${categorySlug}?${finalQueryString}`
        : `${API_BASE_URL}/api/products/?${finalQueryString}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
};

const ShopPage = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const { slug } = useParams();
    const [isOpen, setIsOpen] = React.useState(false);
    const [viewMode, setViewMode] = React.useState('grid'); // 'grid' | 'list'

    const currentPage = parseInt(searchParams.get("page")) || 1;

    const paramsForFetch = new URLSearchParams(searchParams);
    if (!paramsForFetch.has("page")) paramsForFetch.set("page", "1");
    const finalQueryString = paramsForFetch.toString();

    const { data, isLoading, isFetching, isError } = useQuery({
        queryKey: ["products", slug, finalQueryString],
        queryFn: fetchProducts,
        staleTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
    });

    const handlePageChange = (event, value) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("page", value);
        setSearchParams(newParams);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSortChange = (e) => {
        const newParams = new URLSearchParams(searchParams);
        if (e.target.value) newParams.set("sort", e.target.value);
        else newParams.delete("sort");
        newParams.set("page", "1");
        setSearchParams(newParams);
    };

    if (isLoading) return <ProductListSkeleton />;

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center gap-1.5 py-24 px-4 text-center">
                <div className='w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mb-3'>
                    <MdErrorOutline className='text-2xl text-red-300' />
                </div>
                <p className="text-base text-gray-900 font-bold">Couldn't load products</p>
                <p className="text-sm text-gray-400 max-w-xs">Check your connection and try refreshing the page.</p>
            </div>
        );
    }

    const { count, current_page, page_size, total_pages } = data?.pagination;
    
    const totalItems = count ?? data?.products?.length ?? 0;
    const totalPages = total_pages ?? 1;
    const start = (current_page - 1) * page_size + 1
    const end = Math.min(current_page * page_size, count)

    let appliedFilterCount = 0;
    searchParams.forEach((value, key) => {
        if (!EXCLUDED_PARAMS.includes(key) && value) {
            appliedFilterCount += value.split(',').filter(Boolean).length;
        }
    });

    const breadcrumbTrail = [...(data?.breadcrumbs || [])];
    const alreadyHasCurrent = breadcrumbTrail.some(c => c.slug === slug);
    if (slug && data?.category_name && !alreadyHasCurrent) {
        breadcrumbTrail.push({ slug, name: data.category_name });
    }

    return (

        <div className='bg-white min-h-screen'>

            <div className={`h-0.5 w-full bg-primary-500 origin-left transition-transform duration-300 ${isFetching ? 'scale-x-100' : 'scale-x-0'}`} />

            <div className="flex gap-0 lg:gap-6 max-w-400 mx-auto p-4">

                <Sidebar
                    isOpenMenu={isOpen}
                    setIsOpenMenu={setIsOpen}
                    slug={slug}
                    availableFilters={data?.filters || []}
                    category_name={data?.category_name}
                    sub_category={data?.sub_category}
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                />

                {/* Main Content */}
                <div className="flex-1 min-w-0  sm:px-6 sm:py-6">

                    <nav className='hidden sm:flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-4 overflow-x-auto no-scrollbar'>
                        <Link to="/" className='shrink-0 flex items-center gap-1 hover:text-primary-600 transition-colors'>
                            <HiOutlineHome className='text-sm' /> Home
                        </Link>
                        {breadcrumbTrail.map((crumb, index) => {
                            const isLast = index === breadcrumbTrail.length - 1;
                            return (
                                <React.Fragment key={crumb.slug ?? index}>
                                    <FaAngleRight className='text-8px text-gray-300 shrink-0' />
                                    {isLast ? (
                                        <span className='shrink-0 text-gray-900 font-semibold truncate max-w-40 sm:max-w-none'>
                                            {crumb.name}
                                        </span>
                                    ) : (
                                        <Link
                                            to={`/products/${crumb.slug}`}
                                            className='shrink-0 hover:text-primary-600 transition-colors truncate max-w-28 sm:max-w-none'
                                        >
                                            {crumb.name}
                                        </Link>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </nav>

                    <div className='flex flex-wrap flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 mb-6 border-b border-gray-100'>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                                {data?.category_name}
                            </h1>
                            <p className='text-sm text-gray-400 mt-1'>
                                showing {start} to { end } of {totalItems} products
                            </p>
                        </div>

                        <div className='flex items-center gap-2'>

                            <button
                                onClick={() => setIsOpen(true)}
                                className={`lg:hidden cursor-pointer relative flex items-center gap-1.5 text-xs font-semibold text-gray-700 border ${appliedFilterCount > 0 ? 'border-gray-500 bg-gray-200' : 'border-gray-200'} rounded-md px-2 py-1.5 hover:border-gray-300 transition-colors`}
                            >
                                {appliedFilterCount > 0 && (
                                    <span className='flex items-center justify-center h-4.5 min-w-4.5 px-1 rounded-sm bg-slate-800 text-white text-mobile-1 font-bold'>
                                        {appliedFilterCount}
                                    </span>
                                )}
                                Filter
                                <MdTune className="text-sm" />
                            </button>

                            <div className='hidden sm:flex items-center border border-gray-200 rounded-full p-0.5'>
                                <button
                                    onClick={() => setViewMode('list')}
                                    aria-label="List view"
                                    className={`cursor-pointer p-1.5 rounded-full transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-700'}`}
                                >
                                    <HiOutlineListBullet className='text-base' />
                                </button>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    aria-label="Grid view"
                                    className={`cursor-pointer p-1.5 rounded-full transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'text-gray-400 hover:text-gray-700'}`}
                                >
                                    <HiOutlineSquares2X2 className='text-base' />
                                </button>
                            </div>

                            <FormControl
                                size="small"
                                sx={{
                                    minWidth: { xs: 130, sm: 170 },
                                }}
                            >
                                <Select
                                    value={searchParams.get("sort") || ""}
                                    onChange={handleSortChange}
                                    displayEmpty
                                    IconComponent={KeyboardArrowDown}
                                    sx={{
                                        borderRadius: "9999px",
                                        bgcolor: "white",
                                        fontSize: "0.875rem", 
                                        fontWeight: 500,
                                        height: 40,

                                        "& .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#e5e7eb",
                                        },

                                        "&:hover .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#d1d5db",
                                        },

                                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#d1d5db",
                                            borderWidth: "1px",
                                        },

                                        "& .MuiSelect-select": {
                                            padding: "8px 36px 8px 16px !important",
                                        },
                                    }}
                                >
                                    {SORT_OPTIONS.map((opt) => (
                                        <MenuItem key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                        </div>
                    </div>

                    {/* Product list */}
                    <div
                        className={`transition-opacity duration-200 ${isFetching ? 'opacity-60' : 'opacity-100'} ${viewMode === 'grid'
                            ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8'
                            : 'flex flex-col divide-y divide-gray-100'
                            }`}
                    >
                        {data?.products?.length > 0 ? (
                            data.products.map((product, index) => (
                                <SpecListLayout key={product?.uid ?? index} product={product} viewMode={viewMode} />
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center gap-1.5 py-16 sm:py-24 text-center">
                                <div className='w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-3'>
                                    <HiOutlineShoppingBag className='text-2xl text-gray-300' />
                                </div>
                                <p className="text-base text-gray-900 font-bold">No products found</p>
                                <p className="text-sm text-gray-400">Try removing a few filters to see more results.</p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div spacing={2} className="flex items-center justify-center md:justify-between mt-10 sm:mt-14 mb-2 border-t border-gray-300 pt-4 w-full">
                            <span className='hidden md:block text-sm font-medium text-gray-500' >Page {currentPage} of {totalPages}</span>
                            <Pagination
                                count={totalPages}
                                page={currentPage}
                                onChange={handlePageChange}
                                shape='circular'
                                // size="small"
                                className="sm:size-medium! lg:size-large!"
                                showFirstButton
                                showLastButton
                                sx={{
                                    '& .Mui-selected': { backgroundColor: 'var(--color-primary-500) !important', color: '#fff' },
                                }}
                            />
                            <span className='hidden md:block'></span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShopPage;



