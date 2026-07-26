import React from 'react';

const TABS = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
];

const ProductTabs = ({ product, activeTab, onTabChange }) => (
    <div className="mt-12 sm:mt-16">
        <div className="border-b border-slate-200 overflow-x-auto overflow-y-hidden">
            <nav className="flex gap-6 sm:gap-8 min-w-max">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`relative whitespace-nowrap py-3 sm:py-4 font-medium text-xs sm:text-sm transition-colors cursor-pointer
                            ${activeTab === tab.id ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-800'}
                        `}
                    >
                        {tab.label}
                        <span
                            className={`absolute left-0 right-0 -bottom-px h-0.5 rounded-full bg-indigo-600 transition-transform duration-300 origin-left
                                ${activeTab === tab.id ? 'scale-x-100' : 'scale-x-0'}
                            `}
                        />
                    </button>
                ))}
            </nav>
        </div>

        <div className="py-5 sm:py-8">
            {activeTab === 'description' && (
                <div className="border border-slate-200 rounded-2xl p-5 sm:p-6 lg:p-10 bg-white">
                    <div className="prose max-w-none">
                        <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-100 text-slate-900">
                            Product description
                        </h3>
                        <div
                            className="text-slate-600 leading-relaxed text-sm sm:text-base"
                            dangerouslySetInnerHTML={{ __html: product.product.description }}
                        />
                    </div>
                </div>
            )}

            {activeTab === 'specifications' && (
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                    <h3 className="text-lg sm:text-2xl font-bold px-5 sm:px-6 py-4 sm:py-5 border-b border-slate-100 text-slate-900">
                        Specifications
                    </h3>
                    {product?.product?.specifications?.map((spec, index) => (
                        <div
                            key={index}
                            className={`p-5 sm:p-6 ${index !== product.product.specifications.length - 1 ? 'border-b border-slate-100' : ''
                                }`}
                        >
                            <h4 className="font-semibold mb-4 sm:mb-5 text-sm sm:text-base text-slate-800">
                                {spec?.name}
                            </h4>

                            <div className="relative w-full">
                                <div className="hidden sm:block h-full w-px bg-slate-100 left-1/2 -translate-x-1/2 absolute top-0" />

                                <table className="w-full">
                                    <tbody className="grid grid-cols-2 md:grid-cols-2 gap-x-8 gap-y-4 sm:gap-y-3">
                                        {spec?.spec_items?.map((item) => (
                                            <tr
                                                key={item?.id}
                                                className="flex flex-col sm:flex-row gap-1 sm:gap-0 border-b border-slate-100 sm:border-none pb-4 sm:pb-0"
                                            >
                                                <td className="w-full sm:w-1/2 text-xs sm:text-sm text-slate-400">
                                                    {item?.name}
                                                </td>
                                                <td className="w-full sm:w-1/2 text-xs sm:text-[13px] font-medium text-slate-700">
                                                    {item?.value}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
);

export default ProductTabs;