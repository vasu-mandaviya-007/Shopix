

import React, { useRef, useCallback } from 'react';
import axios from 'axios';
import SpecListLayout from '../../../components/layout/SpecListLayout';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useInfiniteQuery } from '@tanstack/react-query';
import SectionHeading from './SectionHeading';
import { getFeaturedProducts } from '../../../api/productApi';

const FeaturedProduct = () => {

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
    } = useInfiniteQuery({
        queryKey: ['featuredProducts'],
        queryFn: ({ pageParam = 1 }) => getFeaturedProducts(pageParam),
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages, lastPageParam) => {
            if (!lastPage.next) return undefined;
            return lastPageParam + 1;
        },
        staleTime: 1000 * 60 * 5,
    })

    const products = data ? data.pages.flatMap(page => page.results) : [];

    const observer = useRef();

    const lastProductElementRef = useCallback(node => {
        if (isFetchingNextPage) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasNextPage) {
                fetchNextPage();
            }
        });
        if (node) observer.current.observe(node);
    }, [isFetchingNextPage, hasNextPage, fetchNextPage]);


    if (isLoading) {
        return (
            <div className="flex flex-col gap-5 justify-center items-center py-16 sm:py-20">
                <AiOutlineLoading3Quarters className="animate-spin h-10 w-10 sm:h-12 sm:w-12 text-blue-500" />
                <p className="loading-dots text-sm sm:text-base font-medium text-gray-500">
                    Loading Products
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center text-red-500 text-sm sm:text-base">
                Error loading products!
            </div>
        );
    }

    return (

        <div className="container mx-auto">

            <SectionHeading title="Explore All Products" />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 mt-10 md:gap-4 lg:gap-6">

                {products.map((product, index) => {
                    if (products.length === index + 1) {
                        return (
                            <div ref={lastProductElementRef} key={product.uid}>
                                <SpecListLayout product={product} />
                            </div>
                        );
                    }
                    return <SpecListLayout product={product} key={product.uid} />;
                })}

            </div>

            {isFetchingNextPage && (
                <div className="flex justify-center items-center py-8 sm:py-10 mt-4">
                    <AiOutlineLoading3Quarters className="animate-spin h-8 w-8 sm:h-10 sm:w-10 text-blue-500" />
                </div>
            )}

            {!hasNextPage && products.length > 0 && (
                <div className="text-center py-8 sm:py-10 text-gray-500 font-medium text-sm sm:text-base">
                    You have seen all the products! 🎉
                </div>
            )}

        </div>

    );
    
};

export default FeaturedProduct;