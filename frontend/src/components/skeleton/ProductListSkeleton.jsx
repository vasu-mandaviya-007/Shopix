

// import Skel from "./Skel";

// const ProductListSkeleton = () => {
//     return (
//         <div className="bg-white min-h-screen">
//             <div className="flex gap-0 lg:gap-6 max-w-360 mx-auto">

//                 <Skel className="hidden lg:block h-[82vh] w-64 shrink-0 rounded-lg" />

//                 <div className="flex-1 min-w-0 px-4 sm:px-6 py-5 sm:py-6">

//                     <Skel className="w-32 h-3 mb-3" />

//                     <div className='flex items-center justify-between pb-5 mb-5 border-b border-gray-100'>
//                         <Skel className="w-40 h-8" />
//                         <Skel className="w-28 h-9 rounded-full" />
//                     </div>

//                     <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
//                         {Array.from({ length: 8 }).map((_, index) => (
//                             <div key={index} className="flex flex-col gap-2">
//                                 <Skel className="h-36 sm:h-44 md:h-48 xl:h-52 rounded-lg" />
//                                 <Skel className="h-3 w-3/4" />
//                                 <Skel className="h-3 w-1/2" />
//                                 <Skel className="h-9 rounded-full" />
//                             </div>
//                         ))}
//                     </div>

//                 </div>

//             </div>
//         </div>
//     );
// };

// export default ProductListSkeleton;









import Skel from "./Skel";

const ProductListSkeleton = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="flex gap-0 lg:gap-6 max-w-400 mx-auto p-4">

                <Skel className="hidden lg:block h-[calc(100vh-88px)] w-70 shrink-0 rounded-2xl" />

                <div className="flex-1 min-w-0 px-4 sm:px-6 py-5 sm:py-6">

                    {/* Breadcrumb */}
                    <Skel className="w-40 h-3.5 mb-4" />

                    {/* Header bar — title + subtitle on left, filter/view-toggle/sort on right */}
                    <div className='flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-gray-100'>
                        <div>
                            <Skel className="w-40 h-8 mb-2" />
                            <Skel className="w-24 h-3.5" />
                        </div>

                        <div className='flex items-center gap-2'>
                            <Skel className="lg:hidden w-20 h-9 rounded-full" />
                            <Skel className="hidden sm:block w-16 h-8 rounded-full" />
                            <Skel className="w-28 h-9 rounded-full" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="flex flex-col gap-2">
                                <Skel className="h-36 sm:h-44 md:h-48 xl:h-52 rounded-lg" />
                                <Skel className="h-3 w-3/4" />
                                <Skel className="h-3 w-1/2" />
                                <div className="flex items-center gap-2 mt-1">
                                    <Skel className="h-9 w-20 rounded-full shrink-0" />
                                    <Skel className="h-9 flex-1 rounded-full" />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </div>
    );
};

export default ProductListSkeleton;





