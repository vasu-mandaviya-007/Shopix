import React, { useRef, useState } from "react";



export const MobileCarousel = ({ images, activeIndex, onIndexChange, onImageTap }) => {

    const trackRef = useRef(null);
    const containerRef = useRef(null);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const touchStartX = useRef(null);
    const hasMoved = useRef(false);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        hasMoved.current = false;
        setIsDragging(true);
    };

    const handleTouchMove = (e) => {
        if (touchStartX.current === null) return;
        const diff = e.touches[0].clientX - touchStartX.current;

        // Chhota sa threshold — accidental tap ko drag na maane
        if (Math.abs(diff) > 5) hasMoved.current = true;

        // Pehli/aakhri image pe resistance lagao (rubber-band feel)
        const atStart = activeIndex === 0 && diff > 0;
        const atEnd = activeIndex === images.length - 1 && diff < 0;
        const resistedDiff = (atStart || atEnd) ? diff * 0.35 : diff;

        setDragOffset(resistedDiff);
    };

    const handleTouchEnd = () => {
        const containerWidth = containerRef.current?.offsetWidth || 1;
        const threshold = containerWidth * 0.2; // 20% swipe se next/prev trigger ho

        if (dragOffset < -threshold && activeIndex < images.length - 1) {
            onIndexChange(activeIndex + 1);
        } else if (dragOffset > threshold && activeIndex > 0) {
            onIndexChange(activeIndex - 1);
        }
        // warna wapas snap ho jayega usi index pe (dragOffset reset)

        setDragOffset(0);
        setIsDragging(false);
        touchStartX.current = null;
    };

    const handleClick = () => {
        // Sirf tab lightbox kholo jab genuinely tap hua ho, drag nahi
        if (!hasMoved.current) onImageTap();
    };

    const containerWidth = containerRef.current?.offsetWidth || 0;
    const baseTranslate = -activeIndex * containerWidth;
    const currentTranslate = baseTranslate + dragOffset;

    return (

        <div ref={containerRef} className="w-full h-full overflow-hidden">

            <div
                ref={trackRef}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={handleClick}
                className="flex h-full cursor-zoom-in"
                style={{
                    transform: `translateX(${currentTranslate}px)`,
                    transition: isDragging ? 'none' : 'transform 0.3s ease-out',
                }}
            >
                {images.map((img, i) => (
                    <div
                        key={i}
                        className="w-full h-full shrink-0 flex items-center justify-center"
                        style={{ width: containerWidth }}
                    >
                        <img
                            src={img?.image}
                            alt="Product"
                            className="w-full h-full object-contain select-none pointer-events-none"
                            draggable={false}
                        />
                    </div>
                ))}
            </div>

            {images.length > 1 && (
                <div className="flex items-center justify-center gap-1.5 py-3">
                    {images.map((_, i) => (
                        <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${i === activeIndex ? 'w-4 bg-primary-600' : 'w-1.5 bg-slate-300'
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
