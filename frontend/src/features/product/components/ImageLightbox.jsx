import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { IoClose } from 'react-icons/io5';


export const ImageLightbox = ({ images, initialIndex, onClose }) => {

    const [index, setIndex] = useState(initialIndex);
    const containerRef = useRef(null);
    const [containerWidth, setContainerWidth] = useState(0);   // ✅ state me rakho
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const touchStartX = useRef(null);
    const hasMoved = useRef(false);

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        window.history.pushState({ lightboxOpen: true }, '');

        const handlePopState = () => {
            onClose();
        };
        window.addEventListener('popstate', handlePopState);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    // ✅ Naya useEffect — mount hote hi aur resize hone pe width measure karo
    useEffect(() => {
        const measure = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth);
            }
        };

        measure();   // mount hote hi turant measure karo

        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);

    const handleClose = () => {
        if (window.history.state?.lightboxOpen) {
            window.history.back();
        } else {
            onClose();
        }
    };

    const goPrev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
    const goNext = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        hasMoved.current = false;
        setIsDragging(true);
    };

    const handleTouchMove = (e) => {
        if (touchStartX.current === null) return;
        const diff = e.touches[0].clientX - touchStartX.current;

        if (Math.abs(diff) > 5) hasMoved.current = true;

        const atStart = index === 0 && diff > 0;
        const atEnd = index === images.length - 1 && diff < 0;
        const resistedDiff = (atStart || atEnd) ? diff * 0.35 : diff;

        setDragOffset(resistedDiff);
    };

    const handleTouchEnd = () => {
        const threshold = containerWidth * 0.2;

        if (dragOffset < -threshold && index < images.length - 1) {
            goNext();
        } else if (dragOffset > threshold && index > 0) {
            goPrev();
        }

        setDragOffset(0);
        setIsDragging(false);
        touchStartX.current = null;
    };

    const baseTranslate = -index * containerWidth;
    const currentTranslate = baseTranslate + dragOffset;

    return (
        <div className="fixed inset-0 z-9999 bg-black/95 flex flex-col">

            <div className="flex items-center justify-between px-4 py-3 shrink-0">
                <span className="text-white/70 text-sm font-medium">
                    {index + 1} / {images.length}
                </span>
                <button
                    onClick={handleClose}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white active:bg-white/20"
                    aria-label="Close"
                >
                    <IoClose size={20} />
                </button>
            </div>

            <div ref={containerRef} className="flex-1 relative overflow-hidden">
                <div
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    className="flex h-full touch-pan-y"
                    style={{
                        transform: `translateX(${currentTranslate}px)`,
                        transition: isDragging ? 'none' : 'transform 0.3s ease-out',
                    }}
                >
                    {images.map((img, i) => (
                        <div
                            key={i}
                            className="h-full shrink-0 flex items-center justify-center"
                            style={{ width: containerWidth }}
                        >
                            <img
                                src={img?.image}
                                alt=""
                                className="max-w-full max-h-full w-full h-full object-contain select-none pointer-events-none"
                                draggable={false}
                            />
                        </div>
                    ))}
                </div>

                {images.length > 1 && (
                    <>
                        <button
                            onClick={goPrev}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white active:bg-white/20"
                            aria-label="Previous image"
                        >
                            <FiChevronLeft size={20} />
                        </button>
                        <button
                            onClick={goNext}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white active:bg-white/20"
                            aria-label="Next image"
                        >
                            <FiChevronRight size={20} />
                        </button>
                    </>
                )}
            </div>

            {images.length > 1 && (
                <div
                    style={{ scrollbarWidth: 'none' }}
                    className="shrink-0 px-4 py-3 overflow-x-auto"
                >
                    <div className="flex gap-2">
                        {images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`shrink-0 w-12 h-12 rounded-lg overflow-hidden ring-2 transition-all
                                    ${i === index ? 'ring-white' : 'ring-transparent opacity-50'}
                                `}
                            >
                                <img src={img?.image} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}; 