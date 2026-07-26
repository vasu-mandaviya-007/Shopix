import React from 'react';
import { FaAngleRight, FaShoppingCart } from 'react-icons/fa';

const CartSkeleton = () => {

    return (

        <div className="container mx-auto px-4 py-6 md:py-8 lg:py-10 max-w-7xl">

            <div className="h-4 w-50 mb-5 md:mb-8 bg-gray-200 rounded-sm"></div>

            {/* Cart Header */}
            <div className="flex items-center justify-between mb-4 md:mb-6">
                <div className="h-6 md:h-7 w-50 bg-gray-200 rounded"></div>
                {/* <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 tracking-tight">
                    Shopping Cart
                </h1> */}
                <div className="h-5 md:h-7 w-22 bg-gray-200 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-6 xl:gap-8 items-start animate-pulse">

                {/* Cart Items Skeleton */}
                <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6 shadow-sm border border-gray-100 rounded-lg bg-white overflow-hidden">

                    <div className="p-4 md:p-6 border-b border-gray-100 bg-gray-50/50">
                        <div className="h-5 md:h-6 w-32 bg-gray-200 rounded"></div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="p-4 md:p-6 flex flex-col justify-between gap-4 md:gap-6">

                                {/* Image + Details */}
                                <div className="flex gap-4 md:gap-5 w-full">
                                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0 bg-gray-200 rounded-lg"></div>

                                    <div className="flex flex-col items-start justify-center flex-1 gap-2.5 w-full">
                                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                                        <div className="flex gap-1.5">
                                            <div className="h-4 w-14 bg-gray-200 rounded-sm"></div>
                                            <div className="h-4 w-14 bg-gray-200 rounded-sm"></div>
                                        </div>
                                        <div className="h-4 bg-gray-200 rounded w-1/3 mt-1"></div>
                                    </div>
                                </div>

                                {/* Qty + Remove */}
                                <div className="flex items-center gap-3 w-full justify-between sm:justify-start">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                        <div className="w-8 h-7 bg-gray-200 rounded-xs"></div>
                                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                    </div>
                                    <div className="w-20 h-8 bg-gray-200 rounded-md"></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer actions */}
                    <div className="p-4 md:p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-center">
                        <div className="h-9 w-full sm:w-36 bg-gray-200 rounded-md"></div>
                        <div className="h-9 w-full sm:w-32 bg-gray-200 rounded-md"></div>
                    </div>
                </div>

                {/* Order Summary Skeleton */}
                <div className="lg:col-span-1 flex flex-col gap-6">

                    {/* Coupon block */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 md:p-6">
                        <div className="h-5 w-32 bg-gray-200 rounded mb-4"></div>
                        <div className="flex gap-3">
                            <div className="h-10 flex-1 bg-gray-200 rounded"></div>
                            <div className="h-10 w-20 bg-gray-200 rounded"></div>
                        </div>
                    </div>

                    {/* Summary block */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                            <div className="h-5 w-28 bg-gray-200 rounded"></div>
                        </div>

                        <div className="p-5 md:p-6 space-y-4">
                            <div className="flex justify-between">
                                <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                <div className="h-4 w-16 bg-gray-200 rounded"></div>
                            </div>
                            <div className="flex justify-between">
                                <div className="h-4 w-16 bg-gray-200 rounded"></div>
                                <div className="h-4 w-12 bg-gray-200 rounded"></div>
                            </div>
                            <div className="flex justify-between">
                                <div className="h-4 w-20 bg-gray-200 rounded"></div>
                                <div className="h-4 w-14 bg-gray-200 rounded"></div>
                            </div>

                            <hr className="border-gray-100 my-4" />

                            <div className="flex justify-between items-center">
                                <div className="h-6 w-14 bg-gray-200 rounded"></div>
                                <div className="h-6 w-20 bg-gray-200 rounded"></div>
                            </div>

                            <div className="h-12 w-full bg-gray-200 rounded-lg mt-4"></div>

                            <div className="h-3 w-40 bg-gray-200 rounded mx-auto mt-6"></div>
                            <div className="flex justify-center gap-3 mt-3">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <div key={i} className="w-7 h-7 bg-gray-200 rounded"></div>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-y-4 gap-x-2 pt-6 mt-2 border-t border-gray-100">
                                {Array.from({ length: 4 }).map((_, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1.5">
                                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                                        <div className="h-2.5 w-16 bg-gray-200 rounded"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    );
};

export default CartSkeleton;