import { FiSend } from "react-icons/fi";

import React, { useEffect, useRef, useState } from 'react';
import ReactImageMagnify from 'react-image-magnify';
import { RxShare2 } from 'react-icons/rx';
import WishlistButton from '../../../components/WishlistButton';
import { ImageLightbox } from './ImageLightbox';
import { MobileCarousel } from './MobileCarousel';
import { Checkbox, IconButton, Stack, Tooltip } from '@mui/material';
import { Alarm, FavoriteBorderRounded, FavoriteRounded, IosShare, Send, ShareOutlined, ShareRounded } from '@mui/icons-material';


// ==================== ProductGallery ====================
const ProductGallery = ({ selectedVariant, activeImage, onImageHover, onShareClick }) => {

    const containerRef = useRef(null);
    const btnsRef = useRef(null);
    const imgRef = useRef(null);
    const [containerSize, setContainerSize] = useState(null);
    const [isDesktop, setIsDesktop] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    useEffect(() => {
        const mql = window.matchMedia('(min-width: 640px)');
        setIsDesktop(mql.matches);

        const handleChange = (e) => setIsDesktop(e.matches);
        mql.addEventListener('change', handleChange);
        return () => mql.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        if (!isDesktop) return;
        if (!containerRef.current?.children[0]) return;

        const updateSize = () => {
            const rect = containerRef.current?.children[0]?.getBoundingClientRect();
            const width = 1800;
            const height = (rect?.height * width) / rect?.width;
            setContainerSize({ width, height });
        };

        updateSize();
        const observer = new ResizeObserver(updateSize);
        observer.observe(containerRef.current.children[0]);
        return () => observer.disconnect();
    }, [selectedVariant, activeImage, isDesktop]);

    useEffect(() => {

        if (!isDesktop) return;

        const element = containerRef.current?.children[0];
        const btnContainer = btnsRef.current;
        if (!element) return;
        if (!btnContainer) return;

        // Define the actions
        const handleMouseEnter = () => {
            btnContainer.style.zIndex = 1;
        };

        const handleMouseLeave = () => {
            btnContainer.style.zIndex = 10;
        };

        // Attach listeners
        element.addEventListener("mouseenter", handleMouseEnter);
        element.addEventListener("mouseleave", handleMouseLeave);

        // Clean up listeners on unmount
        return () => {
            element.removeEventListener("mouseenter", handleMouseEnter);
            element.removeEventListener("mouseleave", handleMouseLeave);
        };

    }, [selectedVariant, activeImage, isDesktop]);

    const images = selectedVariant?.images || [];
    const activeIndex = Math.max(0, images.findIndex((img) => img.image === activeImage));

    const handleMobileIndexChange = (newIndex) => {
        onImageHover(images[newIndex]?.image);
    };

    return (

        <>

            <div className="w-full md:min-w-5/11 md:max-w-5/11 overflow-x-hidden md:overflow-visible md:sticky md:z-10 md:top-25">

                <div className="w-full mb-6 sm:mb-10 p-1">

                    <div className="relative w-full z-1 rounded-2xl ring-1 ring-slate-200 bg-white">

                        {/* <div ref={btnsRef} className="absolute top-3 right-3 z-10 flex flex-col gap-2 sm:gap-2.5">

                            <button
                                onClick={onShareClick}
                                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center text-lg justify-center rounded-full bg-white ring-1 ring-slate-200 text-slate-600 hover:text-primary-600 hover:ring-primary-200 shadow-sm hover:shadow transition-all cursor-pointer"
                                aria-label="Share product"
                            >
                                <RxShare2 />
                            </button>

                            {selectedVariant?.uid && (
                                <WishlistButton productId={selectedVariant?.uid} />
                            )}
                        </div> */}

                        <div className="absolute top-5 right-5 z-10 flex flex-col gap-2 sm:gap-2.5">

                            {/* <Checkbox
                                icon={<FavoriteBorderRounded fontSize="small" />}
                                checkedIcon={<FavoriteRounded fontSize="small" />}
                                inputProps={{ "aria-label": "Add to wishlist" }}
                                sx={{
                                    width : 40,
                                    height : 40,
                                    bgcolor: "rgba(255, 255, 255, 0.85)",
                                    backdropFilter: "blur(2px)",
                                    color: "#555",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                    aspectRatio: 1,
                                    "&:hover": {
                                        bgcolor: "#fdfdfd",
                                    },
                                    "&.Mui-checked": {
                                        color: "#e11d48",
                                    },
                                }}
                            /> */}


                            {/* <button
                                onClick={onShareClick}
                                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center text-lg justify-center rounded-full bg-white ring-1 ring-slate-200 text-slate-600 hover:text-primary-600 hover:ring-primary-200 shadow-sm hover:shadow transition-all cursor-pointer"
                                aria-label="Share product"
                            >
                                <RxShare2 />
                            </button> */}

                            {selectedVariant?.uid && (
                                <WishlistButton productId={selectedVariant?.uid} />
                            )}

                            <IconButton
                                aria-label="Share product"
                                onClick={onShareClick}
                                className="relative!"
                                sx={{
                                    bgcolor: "rgba(255, 255, 255, 0.85)",
                                    backdropFilter: "blur(2px)",
                                    aspectRatio: 1,
                                    color: "#555",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                    "&:hover": {
                                        bgcolor: "#fdfdfd",
                                        color: "#2563eb",
                                    },
                                }}
                            >
                                <ShareRounded className="absolute! top-1/2 left-1/2 -translate-1/2" fontSize="small" />
                            </IconButton>
                        </div>

                        <div
                            ref={containerRef}
                            onClick={() => { if (!isDesktop) setLightboxOpen(true); }}
                            className="border-none product-image h-full flex relative z-5 items-center justify-center"
                        >

                            {images.length > 0 && (

                                isDesktop ? (

                                    <ReactImageMagnify
                                        {...{
                                            smallImage: {
                                                alt: 'Product',
                                                isFluidWidth: true,
                                                src: activeImage,
                                            },
                                            largeImage: {
                                                src: activeImage || '/',
                                                width: containerSize?.width,
                                                height: containerSize?.height,
                                            },
                                            enlargedImagePosition: 'beside',
                                            enlargedImageContainerStyle: {
                                                top: '50%',
                                                translate: '0 -50%',
                                                zIndex: 99999,
                                                position: 'absolute',
                                                background: '#fff',
                                                borderRadius: '1rem',
                                                boxShadow: '0 20px 45px -12px rgba(15, 23, 42, 0.25)',
                                            },
                                            enlargedImageContainerDimensions: {
                                                width: '170%',
                                                height: '100%',
                                            },
                                            shouldUsePositiveSpaceLens: true,
                                        }}
                                    />

                                ) : (

                                    // ==================== MobileCarousel ====================
                                    <MobileCarousel
                                        images={images}
                                        activeIndex={activeIndex}
                                        onIndexChange={handleMobileIndexChange}
                                        onImageTap={() => setLightboxOpen(true)}
                                    />

                                )
                            )}

                        </div>

                    </div>

                    <div
                        style={{ scrollbarWidth: 'thin' }}
                        className="hidden sm:block w-full max-w-full min-w-full mt-3 sm:mt-4 p-1 overflow-x-auto"
                    >
                        <div className="flex gap-2 sm:gap-3">
                            {images.slice(0, 10).map((img, index) => {
                                const isActive = activeImage === img?.image;
                                return (
                                    <button
                                        key={index}
                                        onMouseOver={() => onImageHover(img?.image)}
                                        onClick={() => onImageHover(img?.image)}
                                        className={`cursor-pointer transition-all duration-150 shrink-0 min-w-14 h-14 sm:min-w-18 sm:h-18 md:min-w-20 md:h-20! p-1 rounded-lg bg-white
                                            ${isActive
                                                ? 'ring-2 ring-primary-600 ring-offset-1'
                                                : 'ring-1 ring-slate-200 hover:ring-slate-400'}
                                        `}
                                    >
                                        <div className="relative p-1 h-full overflow-hidden w-full">
                                            <img
                                                src={img?.image}
                                                className="absolute top-1/2 left-1/2 -translate-1/2 max-h-full! max-w-full!"
                                                alt=""
                                            />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* ==================== ImageLightbox (mobile only) ==================== */}
            {lightboxOpen && !isDesktop && (
                <ImageLightbox
                    images={images}
                    initialIndex={activeIndex}
                    onClose={() => setLightboxOpen(false)}
                />
            )}
        </>

    );

};


export default ProductGallery;