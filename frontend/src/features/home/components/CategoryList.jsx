
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom';
import { Button, Skeleton } from '@mui/material';
import { getCategoryList } from '../../../api/productApi.js';
import SectionHeading from './SectionHeading.jsx';


const CategoryList = () => {

    const navigate = useNavigate();

    const {
        data: categories = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategoryList,
        staleTime: 60 * 60 * 1000, // 1 hour
    });

    return (

        <div className="">

            <SectionHeading title={"Shop by Category"} />

            <div className='w-full grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3 md:gap-5 lg:gap-8 mt-4 sm:mt-6 lg:mt-8'>

                {isLoading ? (

                    Array.from({ length: 8 }).map((_, index) => (
                        <div key={index}>
                            <Skeleton className='aspect-square transform-none! rounded-full!' />
                            <Skeleton className='mt-2! sm:mt-3! transform-none! w-[80%]! mx-auto!' />
                        </div>
                    ))

                ) : isError ? (

                    <p className='col-span-full text-center text-sm text-gray-400 py-4'>
                        Couldn't load categories. Please try again later.
                    </p>

                ) : categories.length === 0 ? (

                    <p className='col-span-full text-center text-sm text-gray-400 py-4'>
                        No categories available yet.
                    </p>

                ) : (

                    categories.map((category) => (
                        <div
                            key={category.slug ?? category.id}
                            onClick={() => { navigate(`/products/${category.slug}`); }}
                            className='flex flex-col items-center cursor-pointer group'
                        >
                            <div className='relative bg-gray-100 group-hover:brightness-95 transition-all rounded-full aspect-square w-full'>
                                <img
                                    src={category.category_image}
                                    className='p-1.5 sm:p-2 absolute left-1/2 top-1/2 -translate-1/2 max-h-full! max-w-full!'
                                    alt={category.name}
                                    loading='lazy'
                                />
                            </div>
                            <span className='font-semibold text-mobile-1 sm:text-xs md:text-[13px] lg:text-sm text-center mt-1.5 sm:mt-2 leading-tight'>
                                {category.name}
                            </span>
                        </div>
                    ))

                )}

            </div>

        </div>

    )

}

export default CategoryList;