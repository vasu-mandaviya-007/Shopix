// import React from "react";
// import { IoClose } from "react-icons/io5";


// export const ShareModal = ({ show, onClose }) => {

//     const handleCopyUrl = (e) => {
//         navigator.clipboard.writeText(window.location.href);
//         e.target.innerText = "Copied!";
//         e.target.disabled = true;
//         setTimeout(() => {
//             e.target.innerText = "Copy";
//             e.target.disabled = false;
//         }, 2000);
//     };

//     return (
//         <>
//             <div
//                 className={`fixed w-full h-full top-0 left-0 bg-black/30 z-50 ${show ? "visible" : "invisible"}`}
//                 onClick={onClose}
//             />
//             <div className={`
//                 transition-all z-50
//                 ${show ? "-translate-y-1/2 opacity-100 pointer-events-auto duration-300" : "-translate-y-2/3 opacity-0 pointer-events-none duration-0"}
//                 fixed top-1/2 left-1/2 -translate-x-1/2
//                 w-[90vw] sm:w-120
//                 rounded-xl bg-white shadow-xl border border-gray-300
//             `}>
//                 <div className='relative p-4 sm:p-6'>
//                     <div className='mb-2 flex items-center justify-between'>
//                         <h4 className='font-semibold text-base'>Share</h4>
//                         <IoClose
//                             onClick={onClose}
//                             className='w-8 h-8 p-1.5 text-black/70 hover:text-red-500 rounded-full cursor-pointer hover:bg-gray-100'
//                         />
//                     </div>
//                     <div className='mb-2'>
//                         <div style={{ scrollbarWidth: "thin" }} className='flex items-center overflow-x-auto mt-4 gap-1 sm:gap-2'>
//                             <a href={`https://wa.me/?text=${window.location.href}`} target='_blank' className='hover:bg-gray-100 p-1.5 sm:p-2 rounded-sm text-center shrink-0'>
//                                 <svg className='w-10 sm:w-13 rounded-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#000000"><rect width="512" height="512" rx="15%" fill="#25d366"></rect><path fill="#25d366" stroke="#ffffff" strokeWidth="26" d="M123 393l14-65a138 138 0 1150 47z"></path><path fill="#ffffff" d="M308 273c-3-2-6-3-9 1l-12 16c-3 2-5 3-9 1-15-8-36-17-54-47-1-4 1-6 3-8l9-14c2-2 1-4 0-6l-12-29c-3-8-6-7-9-7h-8c-2 0-6 1-10 5-22 22-13 53 3 73 3 4 23 40 66 59 32 14 39 12 48 10 11-1 22-10 27-19 1-3 6-16 2-18"></path></svg>
//                                 <span className='text-mobile-1 sm:text-xs'>WhatsApp</span>
//                             </a>
//                             <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target='_blank' className='hover:bg-gray-100 p-1.5 sm:p-2 rounded-sm text-center shrink-0'>
//                                 <svg className='w-10 sm:w-13 rounded-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#000000"><rect width="512" height="512" rx="15%" fill="#1877f2"></rect><path d="M355.6 330l11.4-74h-71v-48c0-20.2 9.9-40 41.7-40H370v-63s-29.3-5-57.3-5c-58.5 0-96.7 35.4-96.7 99.6V256h-65v74h65v182h80V330h59.6z" fill="#ffffff"></path></svg>
//                                 <span className='text-mobile-1 sm:text-xs'>Facebook</span>
//                             </a>
//                             <a href={`https://t.me/share/url?url=${window.location.href}`} target='_blank' className='hover:bg-gray-100 p-1.5 sm:p-2 rounded-sm text-center shrink-0'>
//                                 <svg className='w-10 sm:w-13 rounded-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#000000"><rect width="512" height="512" rx="15%" fill="#37aee2"></rect><path fill="#c8daea" d="M199 404c-11 0-10-4-13-14l-32-105 245-144"></path><path fill="#a9c9dd" d="M199 404c7 0 11-4 16-8l45-43-56-34"></path><path fill="#f6fbfe" d="M204 319l135 99c14 9 26 4 30-14l55-258c5-22-9-32-24-25L79 245c-21 8-21 21-4 26l83 26 190-121c9-5 17-3 11 4"></path></svg>
//                                 <span className='text-mobile-1 sm:text-xs'>Telegram</span>
//                             </a>
//                             <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`} target='_blank' className='hover:bg-gray-100 p-1.5 sm:p-2 rounded-sm text-center shrink-0'>
//                                 <svg className='w-10 sm:w-13 rounded-full' viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none"><path fill="#0A66C2" d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727zM13.11 2H2.885A.88.88 0 002 2.866v10.268a.88.88 0 00.885.866h10.226a.882.882 0 00.889-.866V2.865a.88.88 0 00-.889-.864z"></path></svg>
//                                 <span className='text-mobile-1 sm:text-xs'>LinkedIn</span>
//                             </a>
//                             <a href={`https://twitter.com/intent/tweet?url=${window.location.href}`} target='_blank' className='hover:bg-gray-100 p-1.5 sm:p-2 rounded-sm text-center shrink-0'>
//                                 <svg className='w-10 sm:w-13 rounded-full' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#000000"><rect width="512" height="512" rx="15%" fill="#1da1f2"></rect><path fill="#ffffff" d="M437 152a72 72 0 01-40 12a72 72 0 0032-40a72 72 0 01-45 17a72 72 0 00-122 65a200 200 0 01-145-74a72 72 0 0022 94a72 72 0 01-32-7a72 72 0 0056 69a72 72 0 01-32 1a72 72 0 0067 50a200 200 0 01-105 29a200 200 0 00309-179a200 200 0 0035-37"></path></svg>
//                                 <span className='text-mobile-1 sm:text-xs'>Twitter</span>
//                             </a>
//                         </div>

//                         <div className='p-2 mt-4 pl-3 sm:pl-4 border border-gray-300 rounded-lg flex items-center gap-2'>
//                             <input
//                                 type="text"
//                                 value={window.location.href}
//                                 className='w-full border-none pb-0.5 text-gray-600 text-xs sm:text-sm outline-none truncate'
//                                 readOnly
//                             />
//                             <button
//                                 onClick={handleCopyUrl}
//                                 className='bg-blue-500 px-3 sm:px-4 py-1.5 shrink-0 disabled:bg-gray-500 disabled:cursor-not-allowed font-semibold rounded-full text-xs sm:text-sm text-white hover:bg-blue-600 cursor-pointer'
//                             >
//                                 Copy
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };





import React, { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { FiCheck, FiCopy } from 'react-icons/fi';

const SHARE_LINKS = (url) => [
    {
        name: 'WhatsApp',
        href: `https://wa.me/?text=${url}`,
        bg: '#25D366',
        icon: (
            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="15%" fill="#25d366" />
                <path fill="#25d366" stroke="#ffffff" strokeWidth="26" d="M123 393l14-65a138 138 0 1150 47z" />
                <path fill="#ffffff" d="M308 273c-3-2-6-3-9 1l-12 16c-3 2-5 3-9 1-15-8-36-17-54-47-1-4 1-6 3-8l9-14c2-2 1-4 0-6l-12-29c-3-8-6-7-9-7h-8c-2 0-6 1-10 5-22 22-13 53 3 73 3 4 23 40 66 59 32 14 39 12 48 10 11-1 22-10 27-19 1-3 6-16 2-18" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        icon: (
            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="15%" fill="#1877f2" />
                <path d="M355.6 330l11.4-74h-71v-48c0-20.2 9.9-40 41.7-40H370v-63s-29.3-5-57.3-5c-58.5 0-96.7 35.4-96.7 99.6V256h-65v74h65v182h80V330h59.6z" fill="#ffffff" />
            </svg>
        ),
    },
    {
        name: 'Telegram',
        href: `https://t.me/share/url?url=${url}`,
        icon: (
            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="15%" fill="#37aee2" />
                <path fill="#c8daea" d="M199 404c-11 0-10-4-13-14l-32-105 245-144" />
                <path fill="#a9c9dd" d="M199 404c7 0 11-4 16-8l45-43-56-34" />
                <path fill="#f6fbfe" d="M204 319l135 99c14 9 26 4 30-14l55-258c5-22-9-32-24-25L79 245c-21 8-21 21-4 26l83 26 190-121c9-5 17-3 11 4" />
            </svg>
        ),
    },
    {
        name: 'LinkedIn',
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        icon: (
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none">
                <rect width="16" height="16" rx="3" fill="#0A66C2" />
                <path fill="#ffffff" d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727z" />
            </svg>
        ),
    },
    {
        name: 'Twitter',
        href: `https://twitter.com/intent/tweet?url=${url}`,
        icon: (
            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <rect width="512" height="512" rx="15%" fill="#0f1419" />
                <path fill="#ffffff" d="M437 152a72 72 0 01-40 12a72 72 0 0032-40a72 72 0 01-45 17a72 72 0 00-122 65a200 200 0 01-145-74a72 72 0 0022 94a72 72 0 01-32-7a72 72 0 0056 69a72 72 0 01-32 1a72 72 0 0067 50a200 200 0 01-105 29a200 200 0 00309-179a200 200 0 0035-37" />
            </svg>
        ),
    },
];


const ShareModal = ({ show, onClose }) => {

    const [copied, setCopied] = useState(false);
    const url = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
    const rawUrl = typeof window !== 'undefined' ? window.location.href : '';

    const handleCopyUrl = async () => {
        try {
            await navigator.clipboard.writeText(rawUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard API unavailable — fail silently, input is still selectable
        }
    };

    useEffect(() => {

        if (show) {

            document.addEventListener("scroll", onClose);

            window.history.pushState({ shareboxOpen: true }, '');

            const handlePopState = () => {
                onClose();
            };
            window.addEventListener('popstate', handlePopState);

            return () => {
                document.removeEventListener("scroll", onClose);
                window.removeEventListener('popstate', handlePopState);
            };
        }

    }, [show])

    const handleClose = () => {
        if (window.history.state?.shareboxOpen) {
            window.history.back();
        } else {
            onClose();
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/35 backdrop-blur-[3px] z-50 transition-opacity duration-300 ${show ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                onClick={handleClose}
            />
            <div
                className={`fixed top-1/2 left-1/2 -translate-x-1/2 z-50 w-[90vw] sm:w-104
                    rounded-xl bg-white shadow-2xl ring-1 ring-black/5
                    transition-all duration-300
                    ${show ? '-translate-y-1/2 opacity-100 pointer-events-auto' : '-translate-y-[45%] opacity-0 pointer-events-none'}
                `}
            >
                <div className="p-5 sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-semibold text-base text-slate-900">Share this product</h4>
                        <button
                            onClick={handleClose}
                            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                            aria-label="Close share dialog"
                        >
                            <IoClose className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto p-1" style={{ scrollbarWidth: 'thin' }}>
                        {SHARE_LINKS(url).map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-1.5 shrink-0 group"
                            >
                                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl overflow-hidden ring-1 ring-slate-200 transition-transform duration-200 group-hover:scale-105 group-hover:ring-slate-300 group-hover:shadow-md">
                                    {link.icon}
                                </span>
                                <span className="text-mobile-2 text-slate-500 font-medium">{link.name}</span>
                            </a>
                        ))}
                    </div>

                    <div className="mt-5 p-1.5 pl-3.5 border border-slate-200 rounded-xl flex items-center gap-2 bg-slate-50 focus-within:ring-2 focus-within:ring-primary-500/40 focus-within:border-primary-400">
                        <input
                            type="text"
                            value={rawUrl}
                            className="w-full bg-transparent border-none text-slate-600 text-xs sm:text-sm outline-none truncate"
                            readOnly
                            onFocus={(e) => e.target.select()}
                        />
                        <button
                            onClick={handleCopyUrl}
                            className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer
                                ${copied ? 'bg-emerald-600 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'}
                            `}
                        >
                            {copied ? <FiCheck className="w-3.5 h-3.5" /> : <FiCopy className="w-3.5 h-3.5" />}
                            {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ShareModal;