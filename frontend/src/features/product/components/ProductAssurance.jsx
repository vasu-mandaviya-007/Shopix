import React from 'react';
import { FaShieldAlt, FaTruck, FaUndo, FaAward } from 'react-icons/fa';

// Reuses the same icon language as the CartPage trust badges (Secure
// Payment / Free Shipping / Easy Returns) for visual consistency across
// the site, with "Warranty" swapped in here since it's more relevant on
// a product detail page than "24/7 Support".
//
// This is intentionally always rendered -- it's not a fallback for when
// VariantSelector has nothing to show. Trust signals like return policy
// and secure payment belong on every product page, variant or not.
const ITEMS = [
    { icon: FaTruck, label: 'Free Delivery', color: 'text-blue-500' },
    { icon: FaUndo, label: '7 Day Replacement', color: 'text-purple-500' },
    { icon: FaShieldAlt, label: 'Secure Payment', color: 'text-emerald-500' },
    { icon: FaAward, label: '1 Year Warranty', color: 'text-amber-500' },
];

const ProductAssurance = () => (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 py-5 sm:py-6 mt-4 sm:mt-5 border-t border-slate-200">
        {ITEMS.map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center justify-center flex-col gap-2.5">
                <span className="w-9 h-9 shrink-0 rounded-full bg-slate-50 flex items-center justify-center">
                    <Icon className={`text-sm ${color}`} />
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-slate-600 leading-tight">
                    {label}
                </span>
            </div>
        ))}
    </div>
);

export default ProductAssurance;