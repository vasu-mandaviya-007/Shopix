

import React from 'react'
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { getBrandList } from '../../../api/productApi';
import SectionHeading from './SectionHeading';


export const brandsQueryOptions = {
    queryKey: ['brands'],
    queryFn: getBrandList,
    staleTime: 1000 * 60 * 60, // 1 hour — brands rarely change
}; 

const BrandList = () => {

    const navigate = useNavigate();

    const { data: brands = [], isLoading, isError, error } = useQuery(brandsQueryOptions);

    return (

        <div className="">

            <SectionHeading title="Shop by Brand" />

            <div className='w-full grid grid-cols-5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-9 gap-2 sm:gap-3 md:gap-5 lg:gap-8 mt-4 sm:mt-6 lg:mt-8'>

                {isLoading ? (

                    Array.from({ length: 8 }).map((_, index) => (
                        <div key={index}>
                            <Skeleton className='aspect-square transform-none! rounded-full!' />
                            <Skeleton className='mt-2! sm:mt-3! transform-none! w-[80%]! mx-auto!' />
                        </div>
                    ))

                ) : isError ? (

                    <p className='col-span-full text-center text-sm text-gray-400 py-4'>
                        Couldn't load brands. Please try again later.
                    </p>

                ) : brands.length === 0 ? (

                    <p className='col-span-full text-center text-sm text-gray-400 py-4'>
                        No brands available yet.
                    </p>

                ) : (

                    brands.map((brand) => (
                        <div
                            key={brand.slug ?? brand.id ?? brand.name}
                            onClick={() => navigate(`/products/?page=1&Brand=${brand.name}`)}
                            className='flex flex-col items-center cursor-pointer group'
                        >
                            <div className='relative bg-gray-100 group-hover:brightness-95 transition-all rounded-full aspect-square w-full'>
                                <img
                                    src={brand.image}
                                    className='p-1.5 sm:p-2 absolute left-1/2 top-1/2 -translate-1/2 rounded-full max-h-full! max-w-full!'
                                    alt={brand.name}
                                    loading='lazy'
                                />
                            </div>
                            <span className='font-semibold text-mobile-1 sm:text-xs md:text-[13px] lg:text-sm text-center mt-1.5 sm:mt-2 leading-tight'>
                                {brand.name}
                            </span>
                        </div>
                    ))

                )}

            </div>

        </div>
    )
}

export default BrandList;