// import React from 'react';

// const VariantSelector = ({ product, selectedVariant, allKeys, onVariantChange }) => {
//     const getUniqueValuesForKey = (key) => {
//         const values = product.variants.map(
//             (v) => v.attribute_values.find((attr) => attr.attribute_name === key)?.value
//         );
//         return [...new Set(values)]; 
//     };

//     const getImageForColor = (colorValue) => {
//         const matchingVariant = product.variants.find((v) =>
//             v.attribute_values.find((a) => a.attribute_name.toLowerCase() === 'color' && a.value === colorValue)
//         );
//         return matchingVariant?.images[0]?.image || 'https://placehold.co/50';
//     };

//     const checkCombinationExists = (key, value) => {
//         const currentAttributes = selectedVariant?.attribute_values.reduce((acc, curr) => {
//             acc[curr.attribute_name] = curr.value;
//             return acc;
//         }, {});
//         const proposedAttributes = { ...currentAttributes, [key]: value };
//         return product.variants.some((v) =>
//             v.attribute_values.every((attr) => proposedAttributes[attr.attribute_name] === attr.value)
//         );
//     };

//     const handleSelect = (key, value) => {
//         const currentAttributes = selectedVariant.attribute_values.reduce((acc, curr) => {
//             acc[curr.attribute_name] = curr.value;
//             return acc;
//         }, {});
//         const newAttributes = { ...currentAttributes, [key]: value };
//         const bestMatch = product.variants.find((v) =>
//             v.attribute_values.every((attr) => newAttributes[attr.attribute_name] === attr.value)
//         );
//         if (bestMatch) {
//             onVariantChange(bestMatch.uid);
//         } else {
//             const fallback = product.variants.find((v) =>
//                 v.attribute_values.find((attr) => attr.attribute_name === key && attr.value === value)
//             );
//             if (fallback) onVariantChange(fallback.uid);
//         }
//     };

//     return (
//         <div className="py-5 sm:py-6 my-4 sm:my-5 border-t border-b border-slate-200">
//             <h1 className="font-semibold text-sm sm:text-base mb-4 sm:mb-5 text-slate-900">
//                 Variants available
//                 <span className="ml-2 text-slate-400 font-normal">({product.variants.length})</span>
//             </h1>

//             <div className="grid gap-5 sm:gap-6">
//                 {allKeys &&
//                     allKeys.map((key) => {
//                         const isColorAttribute = key.toLowerCase() === 'color';
//                         return (
//                             <div key={key}>
//                                 <h3 className="text-slate-500 font-medium text-xs sm:text-sm">
//                                     {key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()}:{' '}
//                                     <span className="text-slate-900 font-semibold">
//                                         {selectedVariant?.attribute_values.find((a) => a.attribute_name === key)?.value}
//                                     </span>
//                                 </h3>
//                                 <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 mt-3">
//                                     {getUniqueValuesForKey(key).map((val) => {
//                                         const isActive = selectedVariant?.attribute_values.find(
//                                             (a) => a.attribute_name === key && a.value === val
//                                         );
//                                         const isAvailable = checkCombinationExists(key, val);

//                                         if (isColorAttribute) {
//                                             return (
//                                                 <button
//                                                     key={val}
//                                                     onClick={() => handleSelect(key, val)}
//                                                     className={`
//                                                         w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 cursor-pointer rounded-xl border-2 overflow-hidden relative transition-all duration-200
//                                                         ${isActive
//                                                             ? 'border-primary-600 ring-2 ring-primary-100 ring-offset-1'
//                                                             : 'border-slate-200 hover:border-slate-400'}
//                                                         ${!isAvailable && !isActive ? 'opacity-40 grayscale cursor-not-allowed' : ''}
//                                                     `}
//                                                     title={val}
//                                                 >
//                                                     <img
//                                                         src={getImageForColor(val)?.replace('/upload/', '/upload/w_200/')}
//                                                         alt={val}
//                                                         className="absolute top-1/2 left-1/2 -translate-1/2 max-w-full! max-h-full!"
//                                                     />
//                                                 </button>
//                                             );
//                                         }

//                                         return (
//                                             <button
//                                                 key={val}
//                                                 onClick={() => handleSelect(key, val)}
//                                                 className={`
//                                                     border px-4 py-2 min-w-20 cursor-pointer rounded-md text-xs sm:text-[13px] font-medium transition-colors duration-150
//                                                     ${isActive
//                                                         ? 'border-primary-500 bg-primary-50 text-primary-500 font-medium'
//                                                         : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'}
//                                                     ${!isAvailable && !isActive
//                                                         ? 'border-dashed border-slate-300 text-slate-400 bg-slate-50 hover:border-slate-300'
//                                                         : ''}
//                                                 `}
//                                             >
//                                                 {val}
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </div>
//                         );
//                     })}
//             </div>
//         </div>
//     );
// };

// export default VariantSelector;



import React from 'react';

const VariantSelector = ({ product, selectedVariant, allKeys, onVariantChange }) => {

    // 🔧 FIX: with no selectable attributes (e.g. a single-variant product
    // like a gaming console with no color/RAM/storage options), this used
    // to still render the "Variants available (0)" heading + top/bottom
    // borders with nothing underneath -- a visually empty box. Bail out
    // entirely when there's nothing to select.
    if (!allKeys || allKeys.length === 0) return null;

    const getUniqueValuesForKey = (key) => {
        const values = product.variants.map(
            (v) => v.attribute_values.find((attr) => attr.attribute_name === key)?.value
        );
        return [...new Set(values)];
    };

    const getImageForColor = (colorValue) => {
        const matchingVariant = product.variants.find((v) =>
            v.attribute_values.find((a) => a.attribute_name.toLowerCase() === 'color' && a.value === colorValue)
        );
        return matchingVariant?.images[0]?.image || 'https://placehold.co/50';
    };

    const checkCombinationExists = (key, value) => {
        const currentAttributes = selectedVariant?.attribute_values.reduce((acc, curr) => {
            acc[curr.attribute_name] = curr.value;
            return acc;
        }, {});
        const proposedAttributes = { ...currentAttributes, [key]: value };
        return product.variants.some((v) =>
            v.attribute_values.every((attr) => proposedAttributes[attr.attribute_name] === attr.value)
        );
    };

    const handleSelect = (key, value) => {
        const currentAttributes = selectedVariant.attribute_values.reduce((acc, curr) => {
            acc[curr.attribute_name] = curr.value;
            return acc;
        }, {});
        const newAttributes = { ...currentAttributes, [key]: value };
        const bestMatch = product.variants.find((v) =>
            v.attribute_values.every((attr) => newAttributes[attr.attribute_name] === attr.value)
        );
        if (bestMatch) {
            onVariantChange(bestMatch.uid);
        } else {
            const fallback = product.variants.find((v) =>
                v.attribute_values.find((attr) => attr.attribute_name === key && attr.value === value)
            );
            if (fallback) onVariantChange(fallback.uid);
        }
    };

    return (
        <div className="py-5 sm:py-6 mt-4 sm:mt-5 border-t border-slate-200">
            <h1 className="font-semibold text-sm sm:text-base mb-4 sm:mb-5 text-slate-900">
                Variants available
                <span className="ml-2 text-slate-400 font-normal">({product.variants.length})</span>
            </h1>

            <div className="grid gap-5 sm:gap-6">
                {allKeys &&
                    allKeys.map((key) => {
                        const isColorAttribute = key.toLowerCase() === 'color';
                        return (
                            <div key={key}>
                                <h3 className="text-slate-500 font-medium text-xs sm:text-sm">
                                    {key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()}:{' '}
                                    <span className="text-slate-900 font-semibold">
                                        {selectedVariant?.attribute_values.find((a) => a.attribute_name === key)?.value}
                                    </span>
                                </h3>
                                <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 mt-3">
                                    {getUniqueValuesForKey(key).map((val) => {
                                        const isActive = selectedVariant?.attribute_values.find(
                                            (a) => a.attribute_name === key && a.value === val
                                        );
                                        const isAvailable = checkCombinationExists(key, val);

                                        if (isColorAttribute) {
                                            return (
                                                <button
                                                    key={val}
                                                    onClick={() => handleSelect(key, val)}
                                                    className={`
                                                        w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 cursor-pointer rounded-xl border-2 overflow-hidden relative transition-all duration-200
                                                        ${isActive
                                                            ? 'border-primary-600 ring-2 ring-primary-100 ring-offset-1'
                                                            : 'border-slate-200 hover:border-slate-400'}
                                                        ${!isAvailable && !isActive ? 'opacity-40 grayscale cursor-not-allowed' : ''}
                                                    `}
                                                    title={val}
                                                >
                                                    <img
                                                        src={getImageForColor(val)?.replace('/upload/', '/upload/w_200/')}
                                                        alt={val}
                                                        className="absolute top-1/2 left-1/2 -translate-1/2 max-w-full! max-h-full!"
                                                    />
                                                </button>
                                            );
                                        }

                                        return (
                                            <button
                                                key={val}
                                                onClick={() => handleSelect(key, val)}
                                                className={`
                                                    border px-4 py-2 min-w-20 cursor-pointer rounded-md text-xs sm:text-[13px] font-medium transition-colors duration-150
                                                    ${isActive
                                                        ? 'border-primary-500 bg-primary-50 text-primary-500 font-medium'
                                                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'}
                                                    ${!isAvailable && !isActive
                                                        ? 'border-dashed border-slate-300 text-slate-400 bg-slate-50 hover:border-slate-300'
                                                        : ''}
                                                `}
                                            >
                                                {val}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};

export default VariantSelector;