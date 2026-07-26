import React, { useRef } from 'react'
import { Link } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
 
import { Swiper, SwiperSlide } from 'swiper/react';
import { useQuery } from '@tanstack/react-query';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';


import { LiaAngleLeftSolid, LiaAngleRightSolid } from 'react-icons/lia';
import { FaAngleRight } from 'react-icons/fa';
import { Skeleton } from '@mui/material';

import banner_bg from "../../../assets/banner_bg.jpeg"
import { formatPriceINR } from '../../../utils/formatPriceINR';
import { getBanners } from '../../../api/productApi';




const Hero = () => {

    const { data: banners, isLoading, isError, error } = useQuery({
        queryKey: ['heroBanners'],
        queryFn: async () => {
            const response = await getBanners();
            return response.data.banners;
        },
        staleTime: 5 * 60 * 1000
    })

    const prevRef = useRef(null);
    const nextRef = useRef(null);

    if (isError) {
        alert(error)
        return <div className="text-center mt-10 text-red-500">Failed to load banners.</div>;
    }

    return (

        isLoading ? (
            <div className="mt-6 lg:mt-10">
                <Skeleton className='w-full h-62! md:h-100! lg:h-142! rounded-xl! transform-none!' />
            </div>
        ) : (

            <div className="w-full mt-6 lg:mt-10 relative">
                
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    loop={true}
                    pagination={{
                        clickable: true, renderBullet: (index, className) => {
                            return `<span class="${className} hero-bullet"></span>`;
                        },
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current
                    }}
                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}
                    autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    modules={[Pagination, Navigation]}
                    // modules={[Pagination, Navigation, Autoplay]}
                    className="mySwiper relative rounded-xl overflow-hidden shadow-sm w-full mt-6 lg:mt-10 mb-10 lg:mb-20 select-none"
                >

                    <button ref={prevRef} className="custom-prev hidden! sm:flex! absolute left-4 z-20"><LiaAngleLeftSolid /></button>
                    <button ref={nextRef} className="custom-next hidden! sm:flex! absolute right-4 z-20"><LiaAngleRightSolid /></button>

                    {banners?.map((banner) => (

                        <SwiperSlide key={banner?.id}>

                            <div className='relative w-full flex items-center min-h-60 md:min-h-110 lg:min-h-137.5'>

                                <div
                                    style={{
                                        backgroundImage: `url(${banner_bg})`,
                                    }}
                                    className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-6000 ease-out`}
                                />

                                <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-black/15 via-black/0 to-transparent" />

                                <div className="h-full w-full flex items-center justify-between px-6 sm:px-12 md:px-16 lg:px-24 py-10 ">

                                    <div className="w-full md:w-1/2 flex flex-col justify-center text-left z-10 ">

                                        <span className="inline-flex items-center gap-2 py-1 px-2 md:py-1.5 md:px-4 rounded-full bg-white/80 text-gray-900 font-bold text-9px sm:text-xs tracking-widest uppercase mb-3 md:mb-4 w-max mx-0 backdrop-blur-md border border-white/60 shadow-sm">
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            {banner.tag}
                                        </span>

                                        <h1 className="text-sm sm:text-4xl lg:text-5xl font-black text-gray-900 leading-[1.05] mb-2 sm:mb-3 lg:mb-5">
                                            {banner.title}
                                        </h1>

                                        <p className="text-mobile-2 sm:text-base text-gray-500 md:text-gray-700 mb-4 md:mb-6 lg:mb-8 max-w-md mx-auto md:mx-0 font-medium line-clamp-2 md:line-clamp-3">
                                            {banner.subtitle}
                                        </p>

                                        <div>
                                            <Link
                                                to={banner.cta_link}
                                                className="inline-flex z-20 items-center active:scale-95 group gap-2 bg-gray-900 text-white font-bold text-mobile-1 sm:text-sm md:text-base px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-3.5 rounded-full hover:bg-gray-800 transition-all shadow-xl"
                                            >
                                                Explore Category <FaAngleRight className='group-hover:translate-x-1 transition-transform duration-300 mt-0.5' />
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="w-full md:w-1/2 flex items-center justify-center p-4 sm:p-10 relative h-40 sm:h-75 md:h-auto">

                                        <img
                                            src={banner.product_image}
                                            alt={banner.title}
                                            className="max-w-full max-h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 z-10"
                                        />

                                        <div
                                            className="absolute top-1 right-1 sm:top-5 sm:right-5 md:top-8 md:right-8 z-20"
                                            style={{
                                                clipPath: 'polygon(14% 0%, 100% 0%, 100% 100%, 14% 100%, 0% 50%)',
                                            }}
                                        >
                                            <div className="bg-white pl-4 pr-1.5 py-1.5 sm:pl-5 sm:pr-3 sm:py-2.5 md:pl-7 md:pr-4 md:py-3.5 shadow-2xl">
                                                <p className="text-7px sm:text-9px md:text-xs text-gray-500 font-bold uppercase tracking-wider text-center mb-0.5 sm:mb-1">
                                                    Starting At
                                                </p>
                                                <p className="text-xs sm:text-lg md:text-2xl font-extrabold text-orange-600 text-center">
                                                    {formatPriceINR(banner.price)}
                                                </p>
                                                {banner.mrp > banner.price && (
                                                    <p className="text-8px sm:text-mobile-1 md:text-xs text-gray-400 line-through text-center">
                                                        {formatPriceINR(banner.mrp)}
                                                    </p>
                                                )}
                                            </div>
                                            <span className="absolute left-[6%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 rounded-full bg-gray-900/70" />
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

        )

    )

}



export default Hero;

