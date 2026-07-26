import React from 'react';

const Bone = ({ className = "" }) => (
    <div className={`bg-gray-200 rounded-md animate-pulse ${className}`} />
);

export const ProfileSkeleton = () => (
    <div className='bg-white'>
        {/* Responsive Header Skeleton */}
        <div className='flex items-center justify-between px-3 py-3 lg:px-8 lg:py-8 border-b border-gray-100 lg:border-none mb-0 lg:mb-2'>
            <div className='flex items-center gap-2 lg:gap-0 min-w-0'>
                {/* Mobile back button bone */}
                <Bone className='lg:hidden h-9 w-9 rounded-full shrink-0' />
                <div>
                    <Bone className='h-4 lg:h-5 w-32 lg:w-48 mb-1 lg:mb-2 rounded' />
                    <Bone className='hidden lg:block h-3 w-40 rounded' />
                </div>
            </div>
            {/* Edit button bone */}
            <Bone className='h-8 lg:h-9 w-16 lg:w-20 rounded-md lg:rounded-lg shrink-0' />
        </div>

        <div className='px-4 py-6 sm:px-6 lg:px-8 lg:py-0'>
            {/* Avatar Section Skeleton */}
            <div className='flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-center gap-3 sm:gap-5 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-100'>
                <Bone className='h-24 w-24 rounded-2xl shrink-0 shadow-xs' />
                <div className='flex flex-col items-center sm:items-start w-full sm:w-auto'>
                    <Bone className='h-4 w-32 mb-2 rounded' />
                    <Bone className='h-3 w-48 max-w-full rounded' />
                </div>
            </div>

            {/* Form Fields Skeleton (Mapped exactly like the 4 inputs) */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5'>
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i}>
                        <Bone className='h-3.5 w-24 mb-2 rounded' /> {/* Label placeholder */}
                        <Bone className='h-12 w-full rounded-md' /> {/* Input placeholder */}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const IdentityCardSkeleton = ({ compact }) => (
    <div className={`bg-gray-100 relative overflow-hidden ${compact ? "rounded-xl p-4" : "rounded-lg p-5"}`}>
        <div className='flex items-center gap-3'>
            <Bone className={`${compact ? "h-12 w-12" : "h-14 w-14"} rounded-full bg-gray-200 shrink-0`} />
            <div className='flex-1'>
                <Bone className='h-2.5 w-16 mb-2 bg-gray-200' />
                <Bone className='h-3.5 w-28 bg-gray-200' />
            </div>
        </div>
    </div>
);


const OrderCardSkeleton = () => (
    <div className='border border-gray-100 rounded-2xl overflow-hidden bg-white'>

        <div className='flex gap-3 sm:gap-4 p-3 sm:p-4'>

            {/* Product image placeholder */}
            <Bone className='shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl' />

            {/* Order info */}
            <div className='flex-1 min-w-0 flex flex-col justify-between'>
                <div>
                    <Bone className='h-4 w-3/4 mb-2' />
                    <Bone className='h-3 w-32' />
                </div>

                <div className='flex items-center justify-between mt-2 sm:mt-0'>
                    <Bone className='h-5 w-20 rounded-md' />
                    <Bone className='h-4 w-16' />
                </div>
            </div>

        </div>

        {/* Footer strip */}
        <div className='px-3.5 sm:px-4 py-2 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between'>
            <Bone className='h-2.5 w-24' />
            <Bone className='h-2.5 w-20' />
        </div>

    </div>
);

export const OrdersSkeleton = ({ count = 3 }) => (
    <div className='space-y-3 sm:space-y-4'>
        {Array.from({ length: count }).map((_, i) => <OrderCardSkeleton key={i} />)}
    </div>
);

const AddressCardSkeleton = () => (
    <div className='relative border border-gray-100 rounded-xl p-4 bg-gray-50/50'>

        {/* Badge + Name row */}
        <div className='flex items-center gap-2 mb-3 pr-14'>
            <Bone className='h-5 w-14 rounded-md' />
            <Bone className='h-4 w-28 rounded-md' />
        </div>

        {/* Address lines (2 lines, matches pr-14 offset for action buttons) */}
        <div className='space-y-1.5 mb-2 pr-14'>
            <Bone className='h-3 w-full rounded' />
            <Bone className='h-3 w-3/4 rounded' />
        </div>

        {/* Phone row */}
        <Bone className='h-3 w-24 rounded' />

        {/* Action buttons placeholder (edit + delete) */}
        <div className='absolute top-3 right-3 flex flex-col gap-1.5'>
            <Bone className='w-8 h-8 rounded-lg' />
            <Bone className='w-8 h-8 rounded-lg' />
        </div>
    </div>
);

export const AddressesSkeleton = ({ count = 2 }) => (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4'>
        {Array.from({ length: count }).map((_, i) => (
            <AddressCardSkeleton key={i} />
        ))}
    </div>
);