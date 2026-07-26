// import React from 'react';
// import { FaCheckCircle } from 'react-icons/fa';

// // 🔧 CORRECTED DESIGN: highlights are a mix of two sources, not one --
// //
// // 1. Variant-derived (RAM, Storage, etc.) -- this data already lives on
// //    selectedVariant.attribute_values (the same VariantAttributeValue
// //    rows that drive the color/RAM/storage selector). We do NOT store
// //    a separate copy of "12GB RAM" as a highlight in the DB -- that
// //    would duplicate data that already exists and require keeping two
// //    places in sync. Instead we just derive the bullet text from the
// //    variant the user currently has selected, so it updates for free
// //    whenever they switch variants.
// //
// // 2. Static (Camera, Battery, Display, Warranty...) -- these genuinely
// //    don't change across variants, so they stay admin-curated on the
// //    Product itself (the ProductHighlight model), unchanged from before.
// //
// // "Color" is deliberately excluded from the variant-derived list --
// // it's already shown via the color swatches in VariantSelector, so
// // repeating it as a text bullet ("Icy Blue Color") is redundant.
// const ProductHighlights = ({ staticHighlights = [], selectedVariant }) => {

//     const variantHighlights = (selectedVariant?.attribute_values || [])
//         .filter((attr) => attr.attribute_name?.toLowerCase() !== 'color')
//         .map((attr) => `${attr.value} ${attr.attribute_name}`);

//     // Variant specifics first (most relevant to what the user just picked),
//     // then the static marketing highlights.
//     const highlights = [...variantHighlights, ...(staticHighlights || [])];

//     if (highlights.length === 0) return null;

//     return (
//         <div className="mt-4 sm:mt-5">
//             <h3 className="text-sm font-semibold text-slate-800 mb-2.5">Highlights</h3>
//             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-5">
//                 {highlights.map((point, i) => (
//                     <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
//                         <FaCheckCircle className="text-emerald-500 mt-0.5 shrink-0 text-xs" />
//                         <span>{point}</span>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default ProductHighlights;





import React, { useState } from 'react';
import { Cpu, HardDrive, Camera, Smartphone, BatteryFull, CircleCheck } from 'lucide-react';
import { FaChevronUp } from 'react-icons/fa6';

// Icon per highlight "type" -- matches the Flipkart pattern of a small
// light-blue rounded-square icon box to the left of each highlight.
const ICON_MAP = {
    ram: Cpu,
    storage: HardDrive,
    processor: Cpu,
    camera: Camera,
    front_camera: Camera,
    display: Smartphone,
    battery: BatteryFull,
    generic: CircleCheck,
};

// Best-effort static templates for the variant-derived highlights (RAM,
// Storage). These come from selectedVariant.attribute_values, which only
// has a name+value -- there's no admin-written benefit line for these,
// so we fill in a generic-but-accurate benefit per spec type rather than
// making an extra AI call every time someone switches variants.
const VARIANT_HIGHLIGHT_TEMPLATES = {
    ram: { icon: 'ram', benefit: 'Smooth Multitasking' },
    storage: { icon: 'storage', benefit: 'Store More Photos & Apps' },
    'internal storage': { icon: 'storage', benefit: 'Store More Photos & Apps' },
    rom: { icon: 'storage', benefit: 'Store More Photos & Apps' },
};

const HighlightRow = ({ icon, specLabel, benefitText }) => {
    const Icon = ICON_MAP[icon] || CircleCheck;
    return (
        <li className="flex items-start gap-3 py-2.5">
            <span className="w-9 h-9 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
                <Icon className="w-4 h-4 text-slate-600" />
            </span>
            <div className="min-w-0">
                <p className="text-xs text-slate-500 truncate">{specLabel}</p>
                <p className="text-sm font-semibold text-slate-800 leading-snug">{benefitText}</p>
            </div>
        </li>
    );
};

const ProductHighlights = ({ staticHighlights = [], selectedVariant }) => {

    const [isOpen, setIsOpen] = useState(true);

    const variantHighlights = (selectedVariant?.attribute_values || [])
        .filter((attr) => attr.attribute_name?.toLowerCase() !== 'color')
        .map((attr) => {
            const key = attr.attribute_name?.toLowerCase();
            const template = VARIANT_HIGHLIGHT_TEMPLATES[key];
            return {
                icon: template?.icon || 'generic',
                spec_label: `${attr.value} ${attr.attribute_name}`,
                benefit_text: template?.benefit || attr.attribute_name,
            };
        });

    const highlights = [...variantHighlights, ...(staticHighlights || [])];

    if (highlights.length === 0) return null;

    return (
        <div className="mt-4 sm:mt-5 border border-slate-200 rounded-xl">
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-3.5 cursor-pointer"
            >
                <span className="font-bold text-slate-900 text-sm sm:text-base">Product Highlights</span>
                <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                    <FaChevronUp className={`text-xs text-slate-500 transition-transform duration-200 ${isOpen ? '' : 'rotate-180'}`} />
                </span>
            </button>

            {isOpen && (
                <ul className="px-4 pb-2 divide-y divide-slate-100">
                    {highlights.map((h, i) => (
                        <HighlightRow key={i} icon={h.icon} specLabel={h.spec_label} benefitText={h.benefit_text} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ProductHighlights;