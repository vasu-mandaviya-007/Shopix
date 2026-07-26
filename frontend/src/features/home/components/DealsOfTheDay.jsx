

import { FaAngleLeft, FaAngleRight, FaRegClock } from "react-icons/fa";
import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom';
import { formatPriceINR } from '../../../utils/formatPriceINR';
import { useQuery } from "@tanstack/react-query";
import { getDealsOfTheDay } from "../../../api/productApi";
import SectionHeading from "./SectionHeading";


const FALLBACK_IMAGE = 'https://via.placeholder.com/500?text=Product+Image';

// Time remaining until local midnight — gives the "deal ends in" urgency badge
const getTimeUntilMidnight = () => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return midnight.getTime() - now.getTime();
};

const formatCountdown = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(totalSeconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
};

const CardSkeleton = () => (

    <div className="bg-white relative snap-start border min-w-[46%] sm:min-w-[31%] md:min-w-[31.80%] xl:min-w-2/9 max-w-2/9 border-gray-200 rounded-xl p-2 lg:p-4 flex flex-col animate-pulse">
        <div className="relative w-full overflow-hidden">
            <div className="h-30 md:h-50 lg:h-60 max-w-24 md:max-w-full m-auto bg-gray-200"></div>
        </div>
        <div className="mt-3 flex flex-col gap-2">
            <div className="h-2.5 w-1/3 bg-gray-200 rounded"></div>
            <div className="h-3.5 w-4/5 bg-gray-200 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-200 rounded mt-1"></div>
        </div>
    </div>

);

const DealsOfTheDay = () => { 

    const scrollRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false)
    const [showRight, setShowRight] = useState(true)
    const [timeLeft, setTimeLeft] = useState(getTimeUntilMidnight())

    const { data: products = [], isLoading, isError } = useQuery({
        queryKey: ['dealsOfTheDay'],
        queryFn: getDealsOfTheDay,
        staleTime: 1000 * 60 * 5,
    });

    // Countdown ticks every second
    useEffect(() => {
        const timer = setInterval(() => setTimeLeft(getTimeUntilMidnight()), 1000);
        return () => clearInterval(timer);
    }, [])

    const handleNext = () => {
        scrollRef.current?.scrollBy({
            left: 250,
            behavior: 'smooth'
        })
    }

    const handlePrev = () => {
        scrollRef.current?.scrollBy({
            left: -250,
            behavior: 'smooth'
        })
    }

    useEffect(() => {
        if (!scrollRef.current) return;

        const handleScroll = () => {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeft(scrollLeft > 0);
            setShowRight(!(scrollLeft + clientWidth >= scrollWidth - 1));
        }

        handleScroll();
        const node = scrollRef.current;
        node.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);

        return () => {
            node.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        }
    }, [products])

    if (isError || !isLoading && products.length === 0) return null;

    return (

        <div className='p-4 md:p-6 rounded-lg md:rounded-xl bg-sky-50'>

            <SectionHeading
                title="Deals of the Day"
                subtitle="Hot prices, refreshed every day"
                className="px-2 md:px-0"
                right={
                    <>
                        <span className='hidden sm:inline-flex items-center gap-1.5 bg-red-50 text-red-500 border border-red-100 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums'>
                            <FaRegClock className="text-mobile-2" /> Ends in {formatCountdown(timeLeft)}
                        </span>
                        <span className='text-gray-500 font-semibold text-xs md:text-sm whitespace-nowrap'>
                            {isLoading ? '' : `${products.length} Items`}
                        </span>
                    </>
                }
            />

            <div className='relative'>

                <button
                    onClick={handlePrev}
                    aria-label="Scroll left"
                    className={`absolute ${showLeft && !isLoading ? 'hidden md:flex!' : 'hidden!'} items-center justify-center top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 bg-white w-10 h-10 shadow-lg border border-gray-200 hover:bg-gray-50 hover:scale-105 rounded-full text-gray-600 cursor-pointer text-sm transition-all left-0`}
                >
                    <FaAngleLeft />
                </button>

                <button
                    onClick={handleNext}
                    aria-label="Scroll right"
                    className={`absolute ${showRight && !isLoading ? 'hidden md:flex!' : 'hidden!'} items-center justify-center top-1/2 -translate-y-1/2 translate-x-1/2 z-10 bg-white w-10 h-10 shadow-lg border border-gray-200 hover:bg-gray-50 hover:scale-105 rounded-full text-gray-600 cursor-pointer text-sm transition-all right-0`}
                >
                    <FaAngleRight />
                </button>

                {/* Edge fade hints — signal there's more to scroll */}
                <div className={`hidden md:block pointer-events-none absolute left-0 top-0 bottom-0 w-8 md:w-14 bg-linear-to-r from-sky-50 to-transparent z-5 transition-opacity ${showLeft ? 'opacity-100' : 'opacity-0'}`} />
                <div className={`hidden md:block pointer-events-none absolute right-0 top-0 bottom-0 w-8 md:w-14 bg-linear-to-l from-sky-50 to-transparent z-5 transition-opacity ${showRight ? 'opacity-100' : 'opacity-0'}`} />

                <div ref={scrollRef} className="flex scrollbar-hidden overflow-x-auto py-2 md:py-5 scroll-px-1 snap-x snap-mandatory gap-3 md:gap-4 lg:gap-5 px-2 md:px-0">

                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
                    ) : (
                        products.map((product) => {
                            const mainImage =
                                product?.images?.find(img => img.is_main)?.image
                                ?? product?.images?.[0]?.image
                                ?? FALLBACK_IMAGE;

                            const hasRealDiscount = product?.mrp > 0 && product?.price > 0 && product.mrp > product.price;

                            return (
                                <div
                                    key={product?.uid ?? product?.product_slug}
                                    className="bg-white relative snap-start border min-w-[46%] sm:min-w-[31%] md:min-w-[31.80%] xl:min-w-2/9 max-w-2/9 border-gray-200 rounded-xl p-2 lg:p-4 flex flex-col transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 group"
                                    data-id={product?.uid}
                                >

                                    {product?.discount_percent > 0 && (
                                        <p className='text-white ribbon z-10 text-center p-1 text-mobile-1 md:text-xs font-semibold'>
                                            {product?.discount_percent}% off
                                        </p>
                                    )}

                                    <Link
                                        to={`/product/${product.product_slug}/?variant=${product.uid}`}
                                        className="text-sm font-medium text-gray-800 mb-2 leading-snug line-clamp-1"
                                    >

                                        <div className="relative w-full overflow-hidden">
                                            <div className="h-30 md:h-50 lg:h-60 max-w-24 md:max-w-30 m-auto flex items-center justify-center bg-white">
                                                <img
                                                    src={mainImage}
                                                    alt={product?.product_name || "Product"}
                                                    className="absolute top-1/2 p-1 lg:p-4 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full! max-h-full! m-auto transition-transform duration-300 group-hover:scale-105"
                                                    loading='lazy'
                                                    onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex mt-2 lg:mt-0 flex-col">

                                            <div className="text-mobile-1 lg:text-mobile-2 text-gray-400 uppercase tracking-wide mb-1.5 font-semibold">
                                                {product?.primary_category}
                                            </div>

                                            <p className="text-xs md:text-sm font-medium text-gray-800 mb-1 lg:mb-2 leading-snug line-clamp-1">
                                                {product.product_name}
                                            </p>

                                            <div className='flex flex-col-reverse items-start gap-1 md:flex-row md:items-center md:gap-4'>
                                                <div className='flex items-center gap-2 md:gap-4'>
                                                    <span className='font-bold text-green-600 text-sm lg:text-lg'>
                                                        {formatPriceINR(Math.trunc(product?.price))}
                                                    </span>
                                                    {hasRealDiscount && (
                                                        <strike className='text-gray-400 font-semibold text-mobile-1 lg:text-sm'>
                                                            {formatPriceINR(Math.trunc(product?.mrp))}
                                                        </strike>
                                                    )}
                                                </div>
                                            </div>

                                        </div>

                                    </Link>

                                </div>
                            );
                        })
                    )}

                </div>

            </div>

        </div>

    )

}

export default DealsOfTheDay;