
// ==============================================================================
// DESIGN - 1 ( First Sidebar ) 
// ==============================================================================


// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { AnimatePresence, motion } from "framer-motion";
// import { Button, Checkbox, IconButton } from '@mui/material';
// import { FiPlus, FiMinus } from "react-icons/fi";
// import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";

// const excludeParams = ["page", "sort", "q"];

// const Sidebar = ({
//     isOpenMenu,
//     setIsOpenMenu,
//     searchParams,
//     setSearchParams,
//     availableFilters = [],
//     category_name,
//     sub_category = [],
//     slug,
// }) => {

//     const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
//     const [expandFilterId, setExpandFilterId] = useState(null);
//     const [showAllApplied, setShowAllApplied] = useState(false);

//     useEffect(() => {
//         setIsCategoryOpen(sub_category?.length > 0);
//         setExpandFilterId(null);
//     }, [slug, sub_category]);

//     // Mobile drawer khula ho to background scroll lock + backdrop se close ho sake
//     useEffect(() => {
//         document.body.style.overflow = isOpenMenu ? 'hidden' : '';
//         return () => { document.body.style.overflow = ''; };
//     }, [isOpenMenu]);

//     const appliedFilters = [];
//     searchParams.forEach((valueStr, key) => {
//         if (!excludeParams.includes(key) && valueStr) {
//             valueStr.split(",").forEach(val => appliedFilters.push({ key, value: val }));
//         }
//     });

//     const handleFilterChange = (filterName, optionValue) => {
//         const newParams = new URLSearchParams(searchParams);
//         const currentValuesArray = (newParams.get(filterName) || '').split(',').filter(Boolean);

//         const updated = currentValuesArray.includes(optionValue)
//             ? currentValuesArray.filter(val => val !== optionValue)
//             : [...currentValuesArray, optionValue];

//         if (updated.length > 0) newParams.set(filterName, updated.join(','));
//         else newParams.delete(filterName);

//         newParams.set('page', '1');
//         setSearchParams(newParams);
//         // Note: yaha se drawer close nahi karte - user ko multiple filters ek saath select karne dete hai
//     };

//     const clearAllFilters = () => {
//         const newParams = new URLSearchParams();
//         searchParams.forEach((value, key) => {
//             if (excludeParams.includes(key)) newParams.set(key, value);
//         });
//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     return (
//         <>
//             <AnimatePresence>
//                 {isOpenMenu && (
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="fixed inset-0 bg-black/40 z-9 lg:hidden"
//                         onClick={() => setIsOpenMenu(false)}
//                     />
//                 )}
//             </AnimatePresence>

//             <div
//                 style={{ scrollbarWidth: "thin" }}
//                 className={`w-full md:w-65 lg:w-60 xl:w-70 bg-white dark:bg-sidebar-dark shadow-xl top-16 lg:top-20 h-screen md:h-[calc(100vh-88px)] p-4 border border-gray-100 overflow-y-auto fixed flex flex-col ${isOpenMenu ? "translate-x-0" : "-translate-x-full"} duration-300 left-0 z-10 lg:z-1 lg:translate-x-0 lg:sticky lg:block`}
//             >

//                 <div className='mb-3 pb-3 border-b border-b-gray-200 dark:border-b-white/25'>
//                     <div className='flex justify-between items-center'>
//                         <h3 className="font-bold text-lg">Filters</h3>

//                         <IconButton color='error' className='block lg:hidden!' size='small' onClick={() => setIsOpenMenu(false)}>
//                             <FaXmark />
//                         </IconButton>

//                         {appliedFilters.length > 0 && (
//                             <Button onClick={clearAllFilters} variant='text' size='small'>
//                                 Clear all
//                             </Button>
//                         )}
//                     </div>

//                     {appliedFilters.length > 0 && (
//                         <div className={`mt-2 relative pb-6 overflow-hidden ${showAllApplied ? '' : 'max-h-25'}`}>
//                             <div className='flex flex-wrap gap-2 text-xs text-gray-800'>
//                                 {appliedFilters.map((filter, index) => (
//                                     <button
//                                         key={`${filter.key}-${filter.value}-${index}`}
//                                         onClick={() => handleFilterChange(filter.key, filter.value)}
//                                         className='rounded-sm cursor-pointer hover:line-through border border-gray-300 bg-gray-200 hover:bg-gray-300 p-2 inline-flex items-center gap-1'
//                                     >
//                                         <FaXmark /> {filter.value}
//                                     </button>
//                                 ))}
//                             </div>
//                             <button
//                                 className='absolute bottom-0 bg-white w-full cursor-pointer text-left text-blue-500 text-sm font-semibold'
//                                 onClick={() => setShowAllApplied(prev => !prev)}
//                             >
//                                 {showAllApplied ? 'See less' : 'See more'}
//                             </button>
//                         </div>
//                     )}
//                 </div>

//                 <div className='bg-white dark:bg-sidebar-dark category-container rounded overflow-hidden border-b border-b-black/10 dark:border-b-white/25'>
//                     <Button
//                         onClick={() => sub_category?.length > 0 && setIsCategoryOpen(prev => !prev)}
//                         endIcon={sub_category?.length > 0 ? (isCategoryOpen ? <FiMinus /> : <FiPlus />) : null}
//                         className={`${isCategoryOpen ? "bg-[#F5F7FC]! dark:bg-sidebar-dark-active!" : ""} w-full! text-black/70! dark:text-white/90! normal-case! text-sm! text-left! justify-between! py-3! px-4! font-semibold`}
//                     >
//                         {category_name}
//                     </Button>

//                     <AnimatePresence>
//                         {isCategoryOpen && sub_category?.length > 0 && (
//                             <motion.div
//                                 initial={{ height: 0, opacity: 0 }}
//                                 animate={{ height: "auto", opacity: 1 }}
//                                 exit={{ height: 0, opacity: 0 }}
//                                 transition={{ duration: 0.3, ease: "easeInOut" }}
//                                 className="overflow-hidden"
//                             >
//                                 <ul className='category-list space-y-1 text-black dark:text-[#b3b3b3] px-4 pb-4 pt-2'>
//                                     {sub_category.map(category => (
//                                         <li key={category.uid} className='flex items-center gap-3 px-2 py-1.5'>
//                                             <Link to={`/products/${category.slug}`} className='w-full cursor-pointer text-[13px]'>
//                                                 {category.name}
//                                             </Link>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>

//                 {availableFilters.map((filter, index) => {
//                     const activeValuesArray = (searchParams.get(filter.filterName) || '').split(',').filter(Boolean);
//                     const isExpanded = expandFilterId === index;

//                     return (
//                         <div key={filter.filterName} className='bg-white dark:bg-sidebar-dark category-container rounded overflow-hidden border-b border-b-black/10 dark:border-b-white/25'>
//                             <Button
//                                 onClick={() => setExpandFilterId(isExpanded ? null : index)}
//                                 endIcon={isExpanded ? <FaAngleUp className='text-sm!' /> : <FaAngleDown className='text-sm!' />}
//                                 className={`${isExpanded ? "bg-[#F5F7FC]! dark:bg-sidebar-dark-active!" : ""} w-full! text-black/80! dark:text-white/90! normal-case! text-[13px]! text-left! justify-between! py-3! px-4! font-medium!`}
//                             >
//                                 {filter.filterName}
//                                 {activeValuesArray.length > 0 && (
//                                     <span className='text-blue-500 ml-1'>({activeValuesArray.length})</span>
//                                 )}
//                             </Button>

//                             <AnimatePresence>
//                                 {isExpanded && (
//                                     <motion.div
//                                         initial={{ height: 0, opacity: 0 }}
//                                         animate={{ height: "auto", opacity: 1 }}
//                                         exit={{ height: 0, opacity: 0 }}
//                                         transition={{ duration: 0.3, ease: "easeInOut" }}
//                                         className="overflow-hidden"
//                                     >
//                                         <ul className='category-list text-gray-600 dark:text-[#b3b3b3] px-2 pb-4 pt-2'>
//                                             {filter.options && filter.options.map((option, id) => {
//                                                 const checkboxId = `filter-${index}-${id}`;
//                                                 return (
//                                                     <li key={checkboxId} className='flex items-center gap-3'>
//                                                         <Checkbox
//                                                             id={checkboxId}
//                                                             value={option}
//                                                             onChange={() => handleFilterChange(filter.filterName, option)}
//                                                             checked={activeValuesArray.includes(option)}
//                                                             className='dark:text-white/80!'
//                                                             size="small"
//                                                         />
//                                                         <label className='cursor-pointer text-[13px]' htmlFor={checkboxId}>{option}</label>
//                                                     </li>
//                                                 );
//                                             })}
//                                         </ul>
//                                     </motion.div>
//                                 )}
//                             </AnimatePresence>
//                         </div>
//                     );
//                 })}

//                 {/* Mobile: ab drawer auto-close nahi hota, user explicitly "Show results" dabata hai */}
//                 <div className='lg:hidden mt-auto pt-4 sticky bottom-0 bg-white dark:bg-sidebar-dark'>
//                     <Button fullWidth variant='contained' onClick={() => setIsOpenMenu(false)}>
//                         Show results
//                     </Button>
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Sidebar;









// ==============================================================================
// DESIGN - 2 
// ==============================================================================



// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { AnimatePresence, motion } from "framer-motion";
// import { Button, Checkbox, IconButton } from '@mui/material';
// import { FiPlus, FiMinus } from "react-icons/fi";
// import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";

// const excludeParams = ["page", "sort", "q"];

// const checkboxSx = {
//     padding: '4px',
//     color: '#C7C3BA',
//     '&.Mui-checked': { color: '#14151A' },
// };

// const Sidebar = ({
//     isOpenMenu,
//     setIsOpenMenu,
//     searchParams,
//     setSearchParams,
//     availableFilters = [],
//     category_name,
//     sub_category = [],
//     slug,
// }) => {

//     const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
//     const [expandedFilterName, setExpandedFilterName] = useState(null);
//     const [showAllApplied, setShowAllApplied] = useState(false);

//     // IMPORTANT: only depend on `slug`, not on `sub_category` or `availableFilters`.
//     // Those come from the API response, so react-query hands back a brand-new array/object
//     // reference on every refetch — even when a filter checkbox click, sort change, or page
//     // change doesn't actually change the category. If this effect depended on that reference,
//     // it would fire (and collapse whatever the user just opened) on every single interaction,
//     // which is exactly the "filter closes the instant I click it" bug.
//     useEffect(() => {
//         setIsCategoryOpen(sub_category?.length > 0);
//         setExpandedFilterName(null);
//     }, [slug]);

//     useEffect(() => {
//         document.body.style.overflow = isOpenMenu ? 'hidden' : '';
//         return () => { document.body.style.overflow = ''; };
//     }, [isOpenMenu]);

//     const appliedFilters = [];
//     searchParams.forEach((valueStr, key) => {
//         if (!excludeParams.includes(key) && valueStr) {
//             valueStr.split(",").forEach(val => appliedFilters.push({ key, value: val }));
//         }
//     });

//     const handleFilterChange = (filterName, optionValue) => {
//         const newParams = new URLSearchParams(searchParams);
//         const currentValuesArray = (newParams.get(filterName) || '').split(',').filter(Boolean);

//         const updated = currentValuesArray.includes(optionValue)
//             ? currentValuesArray.filter(val => val !== optionValue)
//             : [...currentValuesArray, optionValue];

//         if (updated.length > 0) newParams.set(filterName, updated.join(','));
//         else newParams.delete(filterName);

//         newParams.set('page', '1');
//         setSearchParams(newParams);
//         // drawer intentionally stays open — user picks multiple filters, then taps "Show results"
//     };

//     const clearAllFilters = () => {
//         const newParams = new URLSearchParams();
//         searchParams.forEach((value, key) => {
//             if (excludeParams.includes(key)) newParams.set(key, value);
//         });
//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     return (
//         <>
//             <AnimatePresence>
//                 {isOpenMenu && (
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="fixed inset-0 bg-black/50 z-9 lg:hidden"
//                         onClick={() => setIsOpenMenu(false)}
//                     />
//                 )}
//             </AnimatePresence>

//             <div
//                 style={{ scrollbarWidth: "thin" }}
//                 className={`w-[85vw] max-w-72 md:w-60 lg:w-60 xl:w-68 bg-white top-16 lg:top-20 h-screen md:h-[calc(100vh-88px)] p-0 border border-[#E4E2DC] overflow-y-auto fixed flex flex-col ${isOpenMenu ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 left-0 z-10 lg:z-1 lg:translate-x-0 lg:sticky lg:block shrink-0`}
//             >

//                 <div className='px-4 py-3.5 border-b border-[#E4E2DC] sticky top-0 bg-white z-10'>
//                     <div className='flex justify-between items-center'>
//                         <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[#14151A]">Filters</h3>

//                         <IconButton className='lg:hidden! p-1!' size='small' onClick={() => setIsOpenMenu(false)}>
//                             <FaXmark className='text-[#14151A]' />
//                         </IconButton>

//                         {appliedFilters.length > 0 && (
//                             <Button
//                                 onClick={clearAllFilters}
//                                 size='small'
//                                 className='hidden lg:inline-flex! text-[10px]! font-mono! uppercase! tracking-wider! text-[#736F68]! normal-case! p-0! min-w-0!'
//                             >
//                                 Clear all
//                             </Button>
//                         )}
//                     </div>

//                     {appliedFilters.length > 0 && (
//                         <div className={`mt-2.5 relative overflow-hidden ${showAllApplied ? '' : 'max-h-16'}`}>
//                             <div className='flex flex-wrap gap-1.5'>
//                                 {appliedFilters.map((filter, index) => (
//                                     <button
//                                         key={`${filter.key}-${filter.value}-${index}`}
//                                         onClick={() => handleFilterChange(filter.key, filter.value)}
//                                         className='font-mono text-[10px] cursor-pointer border border-[#E4E2DC] hover:border-[#14151A] bg-[#FAF9F6] px-1.5 py-1 inline-flex items-center gap-1 text-[#14151A]'
//                                     >
//                                         <FaXmark className='text-[8px]' /> {filter.value}
//                                     </button>
//                                 ))}
//                             </div>
//                             {appliedFilters.length > 6 && (
//                                 <button
//                                     className='mt-1.5 text-left text-[10px] font-mono uppercase tracking-wider cursor-pointer text-[#2E5CFF]'
//                                     onClick={() => setShowAllApplied(prev => !prev)}
//                                 >
//                                     {showAllApplied ? 'See less' : 'See more'}
//                                 </button>
//                             )}
//                         </div>
//                     )}
//                 </div>

//                 <div className='border-b border-[#E4E2DC]'>
//                     <Button
//                         onClick={() => sub_category?.length > 0 && setIsCategoryOpen(prev => !prev)}
//                         endIcon={sub_category?.length > 0 ? (isCategoryOpen ? <FiMinus className='text-xs!' /> : <FiPlus className='text-xs!' />) : null}
//                         className={`${isCategoryOpen ? "bg-[#FAF9F6]!" : ""} w-full! text-[#14151A]! normal-case! text-[13px]! font-semibold! text-left! justify-between! py-3! px-4! rounded-none!`}
//                     >
//                         {category_name}
//                     </Button>

//                     <AnimatePresence>
//                         {isCategoryOpen && sub_category?.length > 0 && (
//                             <motion.div
//                                 initial={{ height: 0, opacity: 0 }}
//                                 animate={{ height: "auto", opacity: 1 }}
//                                 exit={{ height: 0, opacity: 0 }}
//                                 transition={{ duration: 0.25, ease: "easeInOut" }}
//                                 className="overflow-hidden"
//                             >
//                                 <ul className='space-y-0.5 px-4 pb-3 pt-1'>
//                                     {sub_category.map(category => (
//                                         <li key={category.uid}>
//                                             <Link to={`/products/${category.slug}`} className='block py-1.5 text-[13px] text-[#736F68] hover:text-[#2E5CFF] transition-colors'>
//                                                 {category.name}
//                                             </Link>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </motion.div>
//                         )}
//                     </AnimatePresence>
//                 </div>

//                 {availableFilters.map((filter, index) => {
//                     const activeValuesArray = (searchParams.get(filter.filterName) || '').split(',').filter(Boolean);
//                     const isExpanded = expandedFilterName === filter.filterName;

//                     return (
//                         <div key={filter.filterName} className='border-b border-[#E4E2DC]'>
//                             <Button
//                                 onClick={() => setExpandedFilterName(isExpanded ? null : filter.filterName)}
//                                 endIcon={isExpanded ? <FaAngleUp className='text-[10px]!' /> : <FaAngleDown className='text-[10px]!' />}
//                                 className={`${isExpanded ? "bg-[#FAF9F6]!" : ""} w-full! text-[#14151A]! normal-case! text-[13px]! font-medium! text-left! justify-between! py-3! px-4! rounded-none!`}
//                             >
//                                 <span>
//                                     {filter.filterName}
//                                     {activeValuesArray.length > 0 && (
//                                         <span className='font-mono text-[#2E5CFF] ml-1.5'>({activeValuesArray.length})</span>
//                                     )}
//                                 </span>
//                             </Button>

//                             <AnimatePresence>
//                                 {isExpanded && (
//                                     <motion.div
//                                         initial={{ height: 0, opacity: 0 }}
//                                         animate={{ height: "auto", opacity: 1 }}
//                                         exit={{ height: 0, opacity: 0 }}
//                                         transition={{ duration: 0.25, ease: "easeInOut" }}
//                                         className="overflow-hidden"
//                                     >
//                                         <ul className='px-3 pb-3 pt-0.5 max-h-52 overflow-y-auto'>
//                                             {filter.options && filter.options.map((option, id) => {
//                                                 const checkboxId = `filter-${index}-${id}`;
//                                                 return (
//                                                     <li key={checkboxId} className='flex items-center gap-2'>
//                                                         <Checkbox
//                                                             id={checkboxId}
//                                                             value={option}
//                                                             onChange={() => handleFilterChange(filter.filterName, option)}
//                                                             checked={activeValuesArray.includes(option)}
//                                                             size="small"
//                                                             sx={checkboxSx}
//                                                         />
//                                                         <label className='cursor-pointer text-[13px] text-[#4B4843]' htmlFor={checkboxId}>{option}</label>
//                                                     </li>
//                                                 );
//                                             })}
//                                         </ul>
//                                     </motion.div>
//                                 )}
//                             </AnimatePresence>
//                         </div>
//                     );
//                 })}

//                 <div className='lg:hidden mt-auto sticky bottom-0 bg-white border-t border-[#E4E2DC] p-3 flex gap-2'>
//                     {appliedFilters.length > 0 && (
//                         <Button
//                             onClick={clearAllFilters}
//                             variant='outlined'
//                             className='rounded-none! border-[#E4E2DC]! text-[#14151A]! normal-case! shrink-0!'
//                         >
//                             Clear
//                         </Button>
//                     )}
//                     <Button
//                         fullWidth
//                         variant='contained'
//                         onClick={() => setIsOpenMenu(false)}
//                         className='rounded-none! bg-[#14151A]! normal-case! shadow-none!'
//                     >
//                         Show results
//                     </Button>
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Sidebar;









// ==============================================================================
// DESIGN - 3 ( Best Overall )
// ==============================================================================



// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { AnimatePresence, motion } from "framer-motion";
// import { Checkbox, IconButton } from '@mui/material';
// import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";
// import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";

// const excludeParams = ["page", "sort", "q"];
// const VISIBLE_OPTIONS = 3;

// const checkboxSx = {
//     padding: '4px',
//     color: 'var(--color-primary-400)',
//     '&.Mui-checked': { color: 'var(--color-primary-500)' },
// };

// // Options can be plain strings, or objects like { label, value, count }.
// const normalizeOption = (option) => {
//     if (typeof option === 'string') return { label: option, value: option, count: null };
//     return { label: option.label ?? option.value ?? option.name, value: option.value ?? option.label ?? option.name, count: option.count ?? null };
// };

// const FilterGroup = ({ filter, activeValuesArray, isExpanded, onToggleExpand, onOptionToggle }) => {
//     const [showAll, setShowAll] = useState(false);
//     const options = (filter.options || []).map(normalizeOption);
//     const visibleOptions = showAll ? options : options.slice(0, VISIBLE_OPTIONS);

//     return (
//         <div className='border-b border-gray-100 last:border-b-0'>
//             <button
//                 onClick={onToggleExpand}
//                 className='cursor-pointer py-3 w-full flex items-center justify-between text-left group'
//             >
//                 <span className='text-sm font-medium text-gray-800 flex items-center gap-1.5'>
//                     {filter.filterName}
//                     {activeValuesArray.length > 0 && (
//                         <span className='flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary-100 text-primary-500 text-mobile-1 font-bold'>
//                             {activeValuesArray.length}
//                         </span>
//                     )}
//                 </span>
//                 <FaAngleDown className={`text-mobile-2 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
//             </button>

//             <AnimatePresence>
//                 {isExpanded && (
//                     <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.2, ease: "easeInOut" }}
//                         className="overflow-hidden"
//                     >
//                         <ul className='pb-2.5 space-y-0.5'>
//                             {visibleOptions.map((option, id) => {
//                                 const checkboxId = `filter-${filter.filterName}-${id}`;
//                                 const checked = activeValuesArray.includes(option.value);
//                                 return (
//                                     <li key={checkboxId}>
//                                         <label
//                                             htmlFor={checkboxId}
//                                             className='cursor-pointer flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-gray-50 transition-colors'
//                                         >
//                                             <span className='flex items-center gap-2 min-w-0'>
//                                                 <Checkbox
//                                                     id={checkboxId}
//                                                     onChange={() => onOptionToggle(filter.filterName, option.value)}
//                                                     checked={checked}
//                                                     size="small"
//                                                     sx={checkboxSx}
//                                                 />
//                                                 <span className='text-[13px] text-gray-600 truncate'>{option.label}</span>
//                                             </span>
//                                             {option.count != null && (
//                                                 <span className='text-xs text-gray-400 shrink-0'>{option.count}</span>
//                                             )}
//                                         </label>
//                                     </li>
//                                 );
//                             })}
//                         </ul>
//                         {options.length > VISIBLE_OPTIONS && (
//                             <button
//                                 onClick={() => setShowAll(prev => !prev)}
//                                 className='cursor-pointer text-xs font-semibold text-primary-500 hover:text-primary-600 -translate-y-1 mb-2 ml-9'
//                             >
//                                 {showAll ? 'Show less' : `View All (${options.length})`}
//                             </button>
//                         )}
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// };

// const Sidebar = ({
//     isOpenMenu,
//     setIsOpenMenu,
//     searchParams,
//     setSearchParams,
//     availableFilters = [],
//     category_name,
//     sub_category = [],
//     slug,
// }) => {

//     const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
//     const [expandedFilterName, setExpandedFilterName] = useState(availableFilters?.[0]?.filterName ?? null);

//     // Only depend on `slug` -- `sub_category` / `availableFilters` get a fresh
//     // reference from the API on every refetch (filter click, sort, page
//     // change), so depending on them here would collapse the panel the user
//     // just opened.
//     useEffect(() => {
//         setIsCategoryOpen(sub_category?.length > 0);
//     }, [slug]);

//     useEffect(() => {
//         document.body.style.overflow = isOpenMenu ? 'hidden' : '';
//         return () => { document.body.style.overflow = ''; };
//     }, [isOpenMenu]);

//     const appliedFilters = [];
//     searchParams.forEach((valueStr, key) => {
//         if (!excludeParams.includes(key) && valueStr) {
//             valueStr.split(",").forEach(val => appliedFilters.push({ key, value: val }));
//         }
//     });

//     const handleFilterChange = (filterName, optionValue) => {
//         const newParams = new URLSearchParams(searchParams);
//         const currentValuesArray = (newParams.get(filterName) || '').split(',').filter(Boolean);

//         const updated = currentValuesArray.includes(optionValue)
//             ? currentValuesArray.filter(val => val !== optionValue)
//             : [...currentValuesArray, optionValue];

//         if (updated.length > 0) newParams.set(filterName, updated.join(','));
//         else newParams.delete(filterName);

//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     const clearAllFilters = () => {
//         const newParams = new URLSearchParams();
//         searchParams.forEach((value, key) => {
//             if (excludeParams.includes(key)) newParams.set(key, value);
//         });
//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     return (
//         <>
//             <AnimatePresence>
//                 {isOpenMenu && (
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         exit={{ opacity: 0 }}
//                         className="fixed inset-0 bg-black/50 z-9 lg:hidden"
//                         onClick={() => setIsOpenMenu(false)}
//                     />
//                 )}
//             </AnimatePresence>

//             <div
//                 style={{ scrollbarWidth: "thin" }}
//                 className={`w-[85vw] max-w-72  lg:w-70 bg-white top-14 bottom-[calc(3.8rem+env(safe-area-inset-bottom))] lg:top-20 lg:bottom-auto lg:h-[calc(100vh-88px)] overflow-y-auto fixed flex flex-col ${isOpenMenu ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 left-0 z-20 lg:z-1 lg:translate-x-0 lg:sticky lg:block shrink-0 px-4 lg:px-4 lg:rounded-2xl lg:border lg:border-gray-100 lg:shadow-xs`}
//             >

//                 <div className='flex items-center justify-between py-3 mb-1 lg:pt-5 sticky top-0 bg-white z-10'>
//                     <div className='flex items-center gap-2'>
//                         <HiOutlineAdjustmentsHorizontal className='text-gray-700' size={17} />
//                         <span className='text-sm font-bold text-gray-900'>Filters</span>
//                         {appliedFilters.length > 0 && (
//                             <span className='flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary-500 text-white text-mobile-2 font-bold'>
//                                 {appliedFilters.length}
//                             </span>
//                         )}
//                     </div>
//                     <div className='flex items-center gap-3'>
//                         {appliedFilters.length > 0 && (
//                             <button onClick={clearAllFilters} className='cursor-pointer text-xs font-semibold text-primary-600 hover:text-primary-700'>
//                                 Clear all
//                             </button>
//                         )}
//                         <IconButton className='lg:hidden! p-1!' size='small' onClick={() => setIsOpenMenu(false)}>
//                             <FaXmark className='text-gray-700 text-sm' />
//                         </IconButton>
//                     </div>
//                 </div>

//                 {appliedFilters.length > 0 && (
//                     <div className='flex flex-wrap gap-1.5 pb-4'>
//                         {appliedFilters.map((filter, index) => (
//                             <button
//                                 key={`${filter.key}-${filter.value}-${index}`}
//                                 onClick={() => handleFilterChange(filter.key, filter.value)}
//                                 className='cursor-pointer group flex items-center gap-1.5 text-xs font-medium bg-primary-50 text-primary-500 border border-primary-100 rounded-full pl-3 pr-2 py-1.5 hover:bg-primary-100 transition-colors'
//                             >
//                                 {filter.value}
//                                 <FaXmark className='text-9px text-primary-400 group-hover:text-primary-600' />
//                             </button>
//                         ))}
//                     </div>
//                 )}

//                 {sub_category?.length > 0 && (
//                     <div className='border-b border-gray-100 '>
//                         <button
//                             onClick={() => setIsCategoryOpen(prev => !prev)}
//                             className='cursor-pointer py-3 w-full flex items-center justify-between text-left'
//                         >
//                             <span className='text-sm font-medium text-gray-800'>{category_name}</span>
//                             <FaAngleDown className={`text-mobile-2 text-gray-400 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         <AnimatePresence>
//                             {isCategoryOpen && (
//                                 <motion.div
//                                     initial={{ height: 0, opacity: 0 }}
//                                     animate={{ height: "auto", opacity: 1 }}
//                                     exit={{ height: 0, opacity: 0 }}
//                                     transition={{ duration: 0.2, ease: "easeInOut" }}
//                                     className="overflow-hidden"
//                                 >
//                                     <ul className='pb-2 space-y-0.5'>
//                                         {sub_category.map(category => (
//                                             <li key={category.uid}>
//                                                 <Link
//                                                     to={`/products/${category.slug}`}
//                                                     className='block rounded-md px-1.5 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors'
//                                                 >
//                                                     {category.name}
//                                                 </Link>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </motion.div>
//                             )}
//                         </AnimatePresence>
//                     </div>
//                 )}

//                 {availableFilters.map((filter) => {
//                     const activeValuesArray = (searchParams.get(filter.filterName) || '').split(',').filter(Boolean);
//                     return (
//                         <FilterGroup
//                             key={filter.filterName}
//                             filter={filter}
//                             activeValuesArray={activeValuesArray}
//                             isExpanded={expandedFilterName === filter.filterName}
//                             onToggleExpand={() => setExpandedFilterName(prev => prev === filter.filterName ? null : filter.filterName)}
//                             onOptionToggle={handleFilterChange}
//                         />
//                     );
//                 })}

//                 <div className='lg:hidden mt-auto sticky bottom-0 bg-white border-t border-gray-100 py-3 -mx-4 px-4 flex gap-2'>
//                     {appliedFilters.length > 0 && (
//                         <button
//                             onClick={clearAllFilters}
//                             className='cursor-pointer flex-1 px-2 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700'
//                         >
//                             Clear
//                         </button>
//                     )}
//                     <button
//                         onClick={() => setIsOpenMenu(false)}
//                         className='cursor-pointer flex-1 px-2 py-2.5 rounded-full bg-gray-900 text-white text-xs font-semibold'
//                     >
//                         Show results
//                     </button>
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Sidebar;











// ==============================================================================
// DESIGN - 3.2 ( MOBILE FIX )
// ==============================================================================


// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { AnimatePresence, motion } from "framer-motion";
// import { Button, Checkbox, FormControl, IconButton, Input, InputAdornment, InputLabel, TextField, Typography } from '@mui/material';
// import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";
// import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
// import { AccountCircle, Search } from '@mui/icons-material';

// const excludeParams = ["page", "sort", "q"];
// const VISIBLE_OPTIONS = 3;
// const SEARCH_THRESHOLD = 8;
// const INITIAL_VISIBLE_OPTIONS = 6;

// const checkboxSx = {
//     padding: '4px',
//     color: 'var(--color-gray-500)',
//     '&.Mui-checked': { color: 'var(--color-primary-500)' },
// };

// // Options can be plain strings, or objects like { label, value, count }.
// const normalizeOption = (option) => {
//     if (typeof option === 'string') return { label: option, value: option, count: null };
//     return { label: option.label ?? option.value ?? option.name, value: option.value ?? option.label ?? option.name, count: option.count ?? null };
// };

// const FilterGroup = ({ filter, activeValuesArray, isExpanded, onToggleExpand, onOptionToggle }) => {

//     // const [showAll, setShowAll] = useState(false);
//     // const options = (filter.options || []).map(normalizeOption);

//     const [query, setQuery] = useState('');
//     const [showAll, setShowAll] = useState(false);

//     const options = useMemo(() => (filter.options || []).map(normalizeOption), [filter.options]);

//     const filteredOptions = useMemo(() => {
//         if (!query.trim()) return options;
//         const q = query.trim().toLowerCase();
//         return options.filter((o) => o.label.toLowerCase().includes(q));
//     }, [options, query]);

//     // const visibleOptions = showAll ? options : options.slice(0, VISIBLE_OPTIONS);
//     const visibleOptions = (showAll || query) ? filteredOptions : filteredOptions.slice(0, INITIAL_VISIBLE_OPTIONS);

//     return (
//         <div className='border-b border-gray-100 last:border-b-0'>
//             <button
//                 onClick={onToggleExpand}
//                 className='cursor-pointer py-3 w-full flex items-center justify-between text-left group'
//             >
//                 <span className='text-mobile-3 uppercase font-medium text-black tracking-wide flex items-center gap-1.5'>
//                     {filter.filterName}
//                     {activeValuesArray.length > 0 && (
//                         <span className='flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary-100 text-primary-500 text-mobile-1 font-bold'>
//                             {activeValuesArray.length}
//                         </span>
//                     )}
//                 </span>
//                 <FaAngleDown className={`text-mobile-2 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
//             </button>

//             <AnimatePresence>
//                 {isExpanded && (
//                     <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.2, ease: "easeInOut" }}
//                         className="overflow-hidden"
//                     >

//                         {
//                             options.length > SEARCH_THRESHOLD && (
//                                 <FormControl
//                                     variant="standard"
//                                     fullWidth
//                                     sx={{ my: 1, px: 1 }}
//                                 >
//                                     <Input
//                                         id={`input`}
//                                         value={query}
//                                         onChange={(e) => setQuery(e.target.value)}
//                                         size='small'
//                                         fullWidth
//                                         placeholder={`Search ${filter.filterName} `}
//                                         startAdornment={
//                                             <InputAdornment position="start">
//                                                 {/* <AccountCircle /> */}
//                                                 <Search fontSize='small' />
//                                             </InputAdornment>
//                                         }
//                                     />
//                                 </FormControl>
//                             )
//                         }

//                         <ul className='pb-2.5 space-y-0.5'>

//                             {visibleOptions.length === 0 ? (
//                                 <Typography variant="caption" color="text.secondary" sx={{ py: 1 }}>
//                                     No matches for "{query}"
//                                 </Typography>
//                             ) : (

//                                 visibleOptions.map((option, id) => {

//                                     const checkboxId = `filter-${filter.filterName}-${id}`;
//                                     const checked = activeValuesArray.includes(option.value);
//                                     return (
//                                         <li key={checkboxId}>
//                                             <label
//                                                 htmlFor={checkboxId}
//                                                 className='cursor-pointer flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-gray-50 transition-colors'
//                                             >
//                                                 <span className='flex items-center gap-2 min-w-0'>
//                                                     <Checkbox
//                                                         id={checkboxId}
//                                                         onChange={() => onOptionToggle(filter.filterName, option.value)}
//                                                         checked={checked}
//                                                         size="small"
//                                                         sx={checkboxSx}
//                                                     />
//                                                     <span className='text-[13px] text-gray-600 truncate'>{option.label}</span>
//                                                 </span>
//                                                 {option.count != null && (
//                                                     <span className='text-xs text-gray-400 shrink-0'>{option.count}</span>
//                                                 )}
//                                             </label>
//                                         </li>
//                                     );
//                                 })

//                             )}

//                         </ul>
//                         {/* {options.length > VISIBLE_OPTIONS && (
//                             <button
//                                 onClick={() => setShowAll(prev => !prev)}
//                                 className='cursor-pointer text-xs font-semibold text-primary-500 hover:text-primary-600 -translate-y-1 mb-2 ml-9'
//                             >
//                                 {showAll ? 'Show less' : `View All (${options.length})`}
//                             </button>
//                         )} */}
//                         {!query && filteredOptions.length > INITIAL_VISIBLE_OPTIONS && (
//                             <Button
//                                 size="small"
//                                 onClick={() => setShowAll((prev) => !prev)}
//                                 sx={{ textTransform: 'none', fontWeight: 600, mt: 0.5, pl: 0 }}
//                             >
//                                 {showAll ? 'Show less' : `View all (${filteredOptions.length})`}
//                             </Button>
//                         )}
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// };

// const Sidebar = ({
//     isOpenMenu,
//     setIsOpenMenu,
//     searchParams,
//     setSearchParams,
//     availableFilters = [],
//     category_name,
//     sub_category = [],
//     slug,
// }) => {

//     const navigate = useNavigate();

//     const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
//     const [expandedFilterName, setExpandedFilterName] = useState(availableFilters?.[0]?.filterName ?? null);

//     // Only depend on `slug` -- `sub_category` / `availableFilters` get a fresh
//     // reference from the API on every refetch (filter click, sort, page
//     // change), so depending on them here would collapse the panel the user
//     // just opened.
//     useEffect(() => {
//         setIsCategoryOpen(sub_category?.length > 0);
//     }, [slug]);

//     useEffect(() => {
//         document.body.style.overflow = isOpenMenu ? 'hidden' : '';
//         return () => { document.body.style.overflow = ''; };
//     }, [isOpenMenu]);

//     // 🔧 Back button should close the full-screen mobile filter sheet
//     // instead of navigating away from the page. When the sheet opens we
//     // push a throwaway history entry; the browser's back button then just
//     // pops that entry (fires `popstate`), which we catch and use to close
//     // the sheet instead of letting the router change pages.
//     const pushedHistoryRef = useRef(false);

//     useEffect(() => {
//         if (!isOpenMenu) return;

//         window.history.pushState({ filterSheet: true }, "");
//         pushedHistoryRef.current = true;

//         const handlePopState = () => {
//             pushedHistoryRef.current = false;
//             setIsOpenMenu(false);
//         };

//         window.addEventListener("popstate", handlePopState);
//         return () => window.removeEventListener("popstate", handlePopState);
//     }, [isOpenMenu]);

//     // All UI-triggered closes (X button, "Show results", backdrop) go through
//     // this instead of calling setIsOpenMenu directly, so the throwaway
//     // history entry we pushed above gets cleaned up rather than left
//     // dangling (which would otherwise eat the user's *next* back press too).
//     const closeSidebar = () => {
//         if (pushedHistoryRef.current) {
//             pushedHistoryRef.current = false;
//             window.history.back();
//         }
//         setIsOpenMenu(false);
//     };

//     const appliedFilters = [];
//     searchParams.forEach((valueStr, key) => {
//         if (!excludeParams.includes(key) && valueStr) {
//             valueStr.split(",").forEach(val => appliedFilters.push({ key, value: val }));
//         }
//     });

//     const handleFilterChange = (filterName, optionValue) => {
//         const newParams = new URLSearchParams(searchParams);
//         const currentValuesArray = (newParams.get(filterName) || '').split(',').filter(Boolean);

//         const updated = currentValuesArray.includes(optionValue)
//             ? currentValuesArray.filter(val => val !== optionValue)
//             : [...currentValuesArray, optionValue];

//         if (updated.length > 0) newParams.set(filterName, updated.join(','));
//         else newParams.delete(filterName);

//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     const clearAllFilters = () => {
//         const newParams = new URLSearchParams();
//         searchParams.forEach((value, key) => {
//             if (excludeParams.includes(key)) newParams.set(key, value);
//         });
//         newParams.set('page', '1');
//         setSearchParams(newParams);
//     };

//     const handleCategoryClick = (e, categorySlug) => {
//         e.preventDefault(); // Link ka default behavior roko

//         if (isOpenMenu) {
//             closeSidebar(); // Sidebar close karo aur throwaway history pop karo

//             // history.back() ko execute hone ka time dene ke liye halka sa timeout
//             setTimeout(() => {
//                 navigate(`/products/${categorySlug}`);
//             }, 10);
//         } else {
//             // Agar desktop pe hai (sidebar wese hi open hai openMenu true nahi hai)
//             navigate(`/products/${categorySlug}`);
//         }
//     };

//     return (
//         <>
//             {/* 🔧 Mobile filter sheet is now a true full-screen overlay (Flipkart
//                 style) -- fixed inset-0, above the navbar and BottomNav (z-100),
//                 with its own header/footer instead of a partial-width side
//                 drawer. No backdrop needed anymore since the panel itself
//                 covers the entire viewport. Desktop keeps the original sticky
//                 card layout untouched (lg: classes below). */}
//             <div
//                 style={{ scrollbarWidth: "thin" }}
//                 className={`fixed inset-0 z-100 bg-white flex flex-col overflow-y-auto transition-transform duration-300 ${isOpenMenu ? "translate-x-0" : "translate-x-full"} lg:translate-x-0 lg:static lg:inset-auto lg:z-1 lg:sticky lg:top-20 lg:h-[calc(100vh-88px)] lg:w-70 lg:shrink-0 lg:rounded-md lg:border lg:border-gray-100 lg:shadow-lg px-4`}
//             >

//                 <div className='flex items-center justify-between py-3 mb-1 lg:pt-5 sticky top-0 bg-white z-10'>
//                     <div className='flex items-center gap-2'>
//                         <HiOutlineAdjustmentsHorizontal className='text-gray-700' size={17} />
//                         <span className='text-sm font-bold text-gray-900'>Filters</span>
//                         {appliedFilters.length > 0 && (
//                             <span className='flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary-500 text-white text-mobile-2 font-bold'>
//                                 {appliedFilters.length}
//                             </span>
//                         )}
//                     </div>
//                     <div className='flex items-center gap-3'>
//                         {appliedFilters.length > 0 && (
//                             <button onClick={clearAllFilters} className='cursor-pointer text-xs font-semibold text-primary-600 hover:text-primary-700'>
//                                 Clear all
//                             </button>
//                         )}
//                         <IconButton className='lg:hidden! p-1!' size='small' onClick={closeSidebar}>
//                             <FaXmark className='text-gray-700 text-sm' />
//                         </IconButton>
//                     </div>
//                 </div>

//                 {appliedFilters.length > 0 && (
//                     <div className='flex flex-wrap gap-1.5 pb-4'>
//                         {appliedFilters.map((filter, index) => (
//                             <button
//                                 key={`${filter.key}-${filter.value}-${index}`}
//                                 onClick={() => handleFilterChange(filter.key, filter.value)}
//                                 className='cursor-pointer group flex items-center gap-1.5 text-xs font-medium bg-primary-50 text-primary-500 border border-primary-100 rounded-full pl-3 pr-2 py-1.5 hover:bg-primary-100 transition-colors'
//                             >
//                                 {filter.value}
//                                 <FaXmark className='text-9px text-primary-400 group-hover:text-primary-600' />
//                             </button>
//                         ))}
//                     </div>
//                 )}

//                 {sub_category?.length > 0 && (
//                     <div className='border-b border-gray-100 '>
//                         <button
//                             onClick={() => setIsCategoryOpen(prev => !prev)}
//                             className='cursor-pointer py-3 w-full flex items-center justify-between text-left'
//                         >
//                             <span className='text-mobile-3 uppercase font-medium text-black'>{category_name}</span>
//                             <FaAngleDown className={`text-mobile-2 text-gray-400 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         <AnimatePresence>
//                             {isCategoryOpen && (
//                                 <motion.div
//                                     initial={{ height: 0, opacity: 0 }}
//                                     animate={{ height: "auto", opacity: 1 }}
//                                     exit={{ height: 0, opacity: 0 }}
//                                     transition={{ duration: 0.2, ease: "easeInOut" }}
//                                     className="overflow-hidden pt-1"
//                                 >
//                                     {/* <TextField placeholder='Search' variant='standard' fullWidth />  */}

//                                     <ul className='pb-2 space-y-0.5'>
//                                         {sub_category.map(category => (
//                                             <li key={category.uid}>
//                                                 <Link
//                                                     to={`/products/${category.slug}`}
//                                                     onClick={(e) => handleCategoryClick(e, category.slug)}
//                                                     className='block rounded-md px-1.5 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors'
//                                                 >
//                                                     {category.name}
//                                                 </Link>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </motion.div>
//                             )}
//                         </AnimatePresence>
//                     </div>
//                 )}

//                 {availableFilters.map((filter) => {
//                     const activeValuesArray = (searchParams.get(filter.filterName) || '').split(',').filter(Boolean);
//                     return (
//                         <FilterGroup
//                             key={filter.filterName}
//                             filter={filter}
//                             activeValuesArray={activeValuesArray}
//                             isExpanded={expandedFilterName === filter.filterName}
//                             onToggleExpand={() => setExpandedFilterName(prev => prev === filter.filterName ? null : filter.filterName)}
//                             onOptionToggle={handleFilterChange}
//                         />
//                     );
//                 })}

//                 <div className='lg:hidden mt-auto sticky bottom-0 bg-white border-t border-gray-100 py-3 -mx-4 px-4 flex gap-2'>
//                     {appliedFilters.length > 0 && (
//                         <button
//                             onClick={clearAllFilters}
//                             className='cursor-pointer flex-1 px-2 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700'
//                         >
//                             Clear
//                         </button>
//                     )}
//                     <button
//                         onClick={closeSidebar}
//                         className='cursor-pointer flex-1 px-2 py-2.5 rounded-full bg-gray-900 text-white text-xs font-semibold'
//                     >
//                         Show results
//                     </button>
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Sidebar;











// ==============================================================================
// DESIGN - 3.3 ( MOBILE FIX )
// ==============================================================================


// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { Link } from 'react-router-dom';
// import { AnimatePresence, motion } from "framer-motion";
// import { Button, Checkbox, FormControl, IconButton, Input, InputAdornment, Typography } from '@mui/material';
// import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";
// import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
// import { Search } from '@mui/icons-material';
// import { useIsDesktop } from '../../../hooks/useIsDesktop';

// const excludeParams = ["page", "sort", "q"];
// const SEARCH_THRESHOLD = 8;
// const INITIAL_VISIBLE_OPTIONS = 6;

// const checkboxSx = {
//     padding: '4px',
//     color: 'var(--color-gray-500)',
//     '&.Mui-checked': { color: 'var(--color-primary-500)' },
// };

// const normalizeOption = (option) => {
//     if (typeof option === 'string') return { label: option, value: option, count: null };
//     return { label: option.label ?? option.value ?? option.name, value: option.value ?? option.label ?? option.name, count: option.count ?? null };
// };

// const FilterGroup = ({ filter, activeValuesArray, isExpanded, onToggleExpand, onOptionToggle }) => {

//     const [query, setQuery] = useState('');
//     const [showAll, setShowAll] = useState(false);

//     const options = useMemo(() => (filter.options || []).map(normalizeOption), [filter.options]);

//     const filteredOptions = useMemo(() => {
//         if (!query.trim()) return options;
//         const q = query.trim().toLowerCase();
//         return options.filter((o) => o.label.toLowerCase().includes(q));
//     }, [options, query]);

//     const visibleOptions = (showAll || query) ? filteredOptions : filteredOptions.slice(0, INITIAL_VISIBLE_OPTIONS);

//     return (
//         <div className='border-b border-gray-200/70 last:border-b-0'>
//             <button
//                 onClick={onToggleExpand}
//                 className='cursor-pointer py-3 w-full flex items-center justify-between text-left group'
//             >
//                 <span className='text-[13px] font-medium text-zinc-700 tracking-wide flex items-center gap-1.5'>
//                     {filter.filterName}
//                     {activeValuesArray.length > 0 && (
//                         <span className='flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary-100 text-primary-500 text-mobile-1 font-bold'>
//                             {activeValuesArray.length}
//                         </span>
//                     )}
//                 </span>
//                 <FaAngleDown className={`text-mobile-2 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
//             </button>

//             <AnimatePresence>
//                 {isExpanded && (
//                     <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.1, ease: "easeInOut" }}
//                         className="overflow-hidden"
//                     >

//                         {
//                             options.length > SEARCH_THRESHOLD && (
//                                 <FormControl
//                                     variant="standard"
//                                     fullWidth
//                                     sx={{ my: 1, px: 1 }}
//                                 >
//                                     <Input
//                                         id={`input`}
//                                         value={query}
//                                         onChange={(e) => setQuery(e.target.value)}
//                                         size='small'
//                                         fullWidth
//                                         placeholder={`Search ${filter.filterName} `}
//                                         startAdornment={
//                                             <InputAdornment position="start">
//                                                 <Search fontSize='small' />
//                                             </InputAdornment>
//                                         }
//                                     />
//                                 </FormControl>
//                             )
//                         }

//                         <ul className='pb-2.5 space-y-0.5'>

//                             {visibleOptions.length === 0 ? (
//                                 <Typography variant="caption" color="text.secondary" sx={{ py: 1 }}>
//                                     No matches for "{query}"
//                                 </Typography>
//                             ) : (

//                                 visibleOptions.map((option, id) => {

//                                     const checkboxId = `filter-${filter.filterName}-${id}`;
//                                     const checked = activeValuesArray.includes(option.value);
//                                     return (
//                                         <li key={checkboxId}>
//                                             <label
//                                                 htmlFor={checkboxId}
//                                                 className='cursor-pointer flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-gray-50 transition-colors'
//                                             >
//                                                 <span className='flex items-center gap-2 min-w-0'>
//                                                     <Checkbox
//                                                         id={checkboxId}
//                                                         onChange={() => onOptionToggle(filter.filterName, option.value)}
//                                                         checked={checked}
//                                                         size="small"
//                                                         sx={checkboxSx}
//                                                     />
//                                                     <span className='text-[13px] text-gray-600 truncate'>{option.label}</span>
//                                                 </span>
//                                                 {option.count != null && (
//                                                     <span className='text-xs text-gray-400 shrink-0'>{option.count}</span>
//                                                 )}
//                                             </label>
//                                         </li>
//                                     );
//                                 })

//                             )}

//                         </ul>
//                         {!query && filteredOptions.length > INITIAL_VISIBLE_OPTIONS && (
//                             <Button
//                                 size="small"
//                                 onClick={() => setShowAll((prev) => !prev)}
//                                 sx={{ textTransform: 'none', fontWeight: 600, mt: 0.5, pl: 0 }}
//                             >
//                                 {showAll ? 'Show less' : `View all (${filteredOptions.length})`}
//                             </Button>
//                         )}
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </div>
//     );
// };

// const Sidebar = ({
//     isOpenMenu,
//     setIsOpenMenu,
//     searchParams,
//     setSearchParams,
//     availableFilters = [],
//     category_name,
//     sub_category = [],
//     slug,
// }) => {

//     const isDesktop = useIsDesktop();

//     const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
//     const [expandedFilterName, setExpandedFilterName] = useState(availableFilters?.[0]?.filterName ?? null);

//     useEffect(() => {
//         setIsCategoryOpen(sub_category?.length > 0);
//     }, [slug]);

//     useEffect(() => {
//         document.body.style.overflow = isOpenMenu ? 'hidden' : '';
//         return () => { document.body.style.overflow = ''; };
//     }, [isOpenMenu]);

//     const [draftParams, setDraftParams] = useState(() => new URLSearchParams(searchParams));

//     useEffect(() => {
//         if (!isDesktop && isOpenMenu) {
//             setDraftParams(new URLSearchParams(searchParams));
//         }
//     }, [isOpenMenu, isDesktop, searchParams]);

//     const effectiveParams = isDesktop ? searchParams : draftParams;

//     const pushedHistoryRef = useRef(false);

//     useEffect(() => {
//         if (!isOpenMenu) return;

//         window.history.pushState({ filterSheet: true }, "");
//         pushedHistoryRef.current = true;

//         const handlePopState = () => {
//             pushedHistoryRef.current = false;
//             setIsOpenMenu(false);
//         };

//         window.addEventListener("popstate", handlePopState);
//         return () => window.removeEventListener("popstate", handlePopState);
//     }, [isOpenMenu]);

//     const closeSidebar = () => {
//         if (pushedHistoryRef.current) {
//             pushedHistoryRef.current = false;
//             window.history.back();
//         }
//         setIsOpenMenu(false);
//     };

//     const applyAndClose = () => {
//         pushedHistoryRef.current = false;
//         setSearchParams(draftParams);
//         setIsOpenMenu(false);
//     };

//     const appliedFilters = [];
//     effectiveParams.forEach((valueStr, key) => {
//         if (!excludeParams.includes(key) && valueStr) {
//             valueStr.split(",").forEach(val => appliedFilters.push({ key, value: val }));
//         }
//     });

//     const handleFilterChange = (filterName, optionValue) => {
//         const updater = (prevParams) => {
//             const newParams = new URLSearchParams(prevParams);
//             const currentValuesArray = (newParams.get(filterName) || '').split(',').filter(Boolean);

//             const updated = currentValuesArray.includes(optionValue)
//                 ? currentValuesArray.filter(val => val !== optionValue)
//                 : [...currentValuesArray, optionValue];

//             if (updated.length > 0) newParams.set(filterName, updated.join(','));
//             else newParams.delete(filterName);

//             newParams.set('page', '1');
//             return newParams;
//         };

//         if (isDesktop) setSearchParams(updater);
//         else setDraftParams(updater);
//     };

//     const clearAllFilters = () => {
//         const clearedFrom = (prevParams) => {
//             const newParams = new URLSearchParams();
//             prevParams.forEach((value, key) => {
//                 if (excludeParams.includes(key)) newParams.set(key, value);
//             });
//             newParams.set('page', '1');
//             return newParams;
//         };

//         if (!isDesktop) setDraftParams(clearedFrom);
//         setSearchParams(clearedFrom);
//     };

//     const handleCategoryLinkClick = () => {
//         setIsOpenMenu(false);
//     };

//     return (
//         <>
//             <div
//                 style={{ scrollbarWidth: "thin" }}
//                 className={`fixed inset-0 z-100 bg-white flex flex-col space-y-1 overflow-y-auto transition-transform duration-300 ${isOpenMenu ? "translate-x-0" : "translate-x-full"} lg:translate-x-0 lg:inset-auto lg:z-1 lg:sticky lg:top-20 lg:h-[calc(100vh-88px)] lg:w-70 lg:shrink-0 lg:rounded-md lg:border lg:border-gray-100 lg:shadow-lg px-4`}
//             >

//                 <div className='flex items-center justify-between py-3 mb-1 lg:pt-5 sticky top-0 bg-white z-10'>
//                     <div className='flex items-center gap-2'>
//                         <HiOutlineAdjustmentsHorizontal className='text-gray-700' size={17} />
//                         <span className='text-sm font-bold text-gray-900'>Filters</span>
//                         {appliedFilters.length > 0 && (
//                             <span className='flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary-500 text-white text-mobile-2 font-bold'>
//                                 {appliedFilters.length}
//                             </span>
//                         )}
//                     </div>
//                     <div className='flex items-center gap-3'>
//                         {appliedFilters.length > 0 && (
//                             <button onClick={clearAllFilters} className='cursor-pointer text-xs font-semibold text-primary-600 hover:text-primary-700'>
//                                 Clear all
//                             </button>
//                         )}
//                         <IconButton className='lg:hidden! p-1!' size='small' onClick={closeSidebar}>
//                             <FaXmark className='text-gray-700 text-sm' />
//                         </IconButton>
//                     </div>
//                 </div>

//                 {appliedFilters.length > 0 && (
//                     <div className='flex flex-wrap gap-1.5 pb-4'>
//                         {appliedFilters.map((filter, index) => (
//                             <button
//                                 key={`${filter.key}-${filter.value}-${index}`}
//                                 onClick={() => handleFilterChange(filter.key, filter.value)}
//                                 className='cursor-pointer group flex items-center gap-1.5 text-xs font-medium bg-primary-50 text-primary-500 border border-primary-100 rounded-full pl-3 pr-2 py-1.5 hover:bg-primary-100 transition-colors'
//                             >
//                                 {filter.value}
//                                 <FaXmark className='text-9px text-primary-400 group-hover:text-primary-600' />
//                             </button>
//                         ))}
//                     </div>
//                 )}

//                 {sub_category?.length > 0 && (
//                     <div className='border-b border-gray-200 '>
//                         <button
//                             onClick={() => setIsCategoryOpen(prev => !prev)}
//                             className='cursor-pointer py-3 w-full flex items-center justify-between text-left'
//                         >
//                             <span className='text-[13px] font-medium text-zinc-800'>{category_name}</span>
//                             <FaAngleDown className={`text-mobile-2 text-gray-400 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
//                         </button>

//                         <AnimatePresence>
//                             {isCategoryOpen && (
//                                 <motion.div
//                                     initial={{ height: 0, opacity: 0 }}
//                                     animate={{ height: "auto", opacity: 1 }}
//                                     exit={{ height: 0, opacity: 0 }}
//                                     transition={{ duration: 0.2, ease: "easeInOut" }}
//                                     className="overflow-hidden pt-1"
//                                 >
//                                     <ul className='pb-2 space-y-0.5'>
//                                         {sub_category.map(category => (
//                                             <li key={category.uid}>
//                                                 <Link
//                                                     to={`/products/${category.slug}`}
//                                                     onClick={handleCategoryLinkClick}
//                                                     className='block rounded-md px-1.5 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors'
//                                                 >
//                                                     {category.name}
//                                                 </Link>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </motion.div>
//                             )}
//                         </AnimatePresence>
//                     </div>
//                 )}

//                 {availableFilters.map((filter) => {
//                     const activeValuesArray = (effectiveParams.get(filter.filterName) || '').split(',').filter(Boolean);
//                     return (
//                         <FilterGroup
//                             key={filter.filterName}
//                             filter={filter}
//                             activeValuesArray={activeValuesArray}
//                             isExpanded={expandedFilterName === filter.filterName}
//                             onToggleExpand={() => setExpandedFilterName(prev => prev === filter.filterName ? null : filter.filterName)}
//                             onOptionToggle={handleFilterChange}
//                         />
//                     );
//                 })}

//                 <div className='lg:hidden mt-auto sticky bottom-0 bg-white border-t border-gray-100 py-3 -mx-4 px-4 flex gap-2'>
//                     {appliedFilters.length > 0 && (
//                         <button
//                             onClick={clearAllFilters}
//                             className='cursor-pointer flex-1 px-2 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700'
//                         >
//                             Clear
//                         </button>
//                     )}
//                     <button
//                         onClick={applyAndClose}
//                         className='cursor-pointer flex-1 px-2 py-2.5 rounded-full bg-gray-900 text-white text-xs font-semibold'
//                     >
//                         Show results
//                     </button>
//                 </div>

//             </div>
//         </>
//     );
// };

// export default Sidebar;






import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from "framer-motion";
import { Button, Checkbox, FormControl, IconButton, Input, InputAdornment, Typography } from '@mui/material';
import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { Search } from '@mui/icons-material';
import { useIsDesktop } from '../../../hooks/useIsDesktop';

const excludeParams = ["page", "sort", "q"];
const SEARCH_THRESHOLD = 8;
const INITIAL_VISIBLE_OPTIONS = 6;

const checkboxSx = {
    padding: '4px',
    color: 'var(--color-gray-500)',
    '&.Mui-checked': { color: 'var(--color-primary-500)' },
};

const normalizeOption = (option) => {
    if (typeof option === 'string') return { label: option, value: option, count: null };
    return { label: option.label ?? option.value ?? option.name, value: option.value ?? option.label ?? option.name, count: option.count ?? null };
};

const FilterGroup = ({ filter, activeValuesArray, isExpanded, onToggleExpand, onOptionToggle }) => {

    const [query, setQuery] = useState('');
    const [showAll, setShowAll] = useState(false);

    const options = useMemo(() => (filter.options || []).map(normalizeOption), [filter.options]);

    const filteredOptions = useMemo(() => {
        if (!query.trim()) return options;
        const q = query.trim().toLowerCase();
        return options.filter((o) => o.label.toLowerCase().includes(q));
    }, [options, query]);

    const visibleOptions = (showAll || query) ? filteredOptions : filteredOptions.slice(0, INITIAL_VISIBLE_OPTIONS);

    return (
        <div className='border-b border-gray-200/70 last:border-b-0'>
            <button
                onClick={onToggleExpand}
                className='cursor-pointer py-3 w-full flex items-center justify-between text-left group'
            >
                <span className='text-[13px] font-medium text-zinc-700 tracking-wide flex items-center gap-1.5'>
                    {filter.filterName}
                    {activeValuesArray.length > 0 && (
                        <span className='flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary-100 text-primary-500 text-mobile-1 font-bold'>
                            {activeValuesArray.length}
                        </span>
                    )}
                </span>
                <FaAngleDown className={`text-mobile-2 text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.1, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >

                        {
                            options.length > SEARCH_THRESHOLD && (
                                <FormControl
                                    variant="standard"
                                    fullWidth
                                    sx={{ my: 1, px: 1 }}
                                >
                                    <Input
                                        id={`input`}
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        size='small'
                                        fullWidth
                                        placeholder={`Search ${filter.filterName} `}
                                        startAdornment={
                                            <InputAdornment position="start">
                                                <Search fontSize='small' />
                                            </InputAdornment>
                                        }
                                    />
                                </FormControl>
                            )
                        }

                        <ul className='pb-2.5 space-y-0.5'>

                            {visibleOptions.length === 0 ? (
                                <Typography variant="caption" color="text.secondary" sx={{ py: 1 }}>
                                    No matches for "{query}"
                                </Typography>
                            ) : (

                                visibleOptions.map((option, id) => {

                                    const checkboxId = `filter-${filter.filterName}-${id}`;
                                    const checked = activeValuesArray.includes(option.value);
                                    return (
                                        <li key={checkboxId}>
                                            <label
                                                htmlFor={checkboxId}
                                                className='cursor-pointer flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 -mx-1.5 hover:bg-gray-50 transition-colors'
                                            >
                                                <span className='flex items-center gap-2 min-w-0'>
                                                    <Checkbox
                                                        id={checkboxId}
                                                        onChange={() => onOptionToggle(filter.filterName, option.value)}
                                                        checked={checked}
                                                        size="small"
                                                        sx={checkboxSx}
                                                    />
                                                    <span className='text-[13px] text-gray-600 truncate'>{option.label}</span>
                                                </span>
                                                {option.count != null && (
                                                    <span className='text-xs text-gray-400 shrink-0'>{option.count}</span>
                                                )}
                                            </label>
                                        </li>
                                    );
                                })

                            )}

                        </ul>
                        {!query && filteredOptions.length > INITIAL_VISIBLE_OPTIONS && (
                            <Button
                                size="small"
                                onClick={() => setShowAll((prev) => !prev)}
                                sx={{ textTransform: 'none', fontWeight: 600, mt: 0.5, pl: 0 }}
                            >
                                {showAll ? 'Show less' : `View all (${filteredOptions.length})`}
                            </Button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// 🔧 BUG FIX: selected values for a filter used to be stored as a single
// comma-joined query param (e.g. ?Color=Black,Blue) and split/joined by
// "," everywhere. That breaks the moment any spec VALUE itself contains a
// comma (e.g. a resolution/spec string like "1920x1080, 60Hz") -- it gets
// torn into extra fake "values", so the checkbox never matches and
// toggling adds/removes the wrong fragments instead of the real one.
//
// Fix: stop encoding multiple values into one comma string. URLSearchParams
// natively supports multiple entries for the same key (?Color=Black&Color=Blue),
// which is exactly what we need -- read with .getAll(key), write by
// deleting the key and .append()-ing each value back. No manual
// split/join anywhere, so a comma inside a value is just... a character.
const Sidebar = ({
    isOpenMenu,
    setIsOpenMenu,
    searchParams,
    setSearchParams,
    availableFilters = [],
    category_name,
    sub_category = [],
    slug,
}) => {

    const isDesktop = useIsDesktop();

    const [isCategoryOpen, setIsCategoryOpen] = useState(sub_category?.length > 0);
    const [expandedFilterName, setExpandedFilterName] = useState(availableFilters?.[0]?.filterName ?? null);

    useEffect(() => {
        setIsCategoryOpen(sub_category?.length > 0);
    }, [slug]);

    useEffect(() => {
        document.body.style.overflow = isOpenMenu ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpenMenu]);

    const [draftParams, setDraftParams] = useState(() => new URLSearchParams(searchParams));

    useEffect(() => {
        if (!isDesktop && isOpenMenu) {
            setDraftParams(new URLSearchParams(searchParams));
        }
    }, [isOpenMenu, isDesktop, searchParams]);

    const effectiveParams = isDesktop ? searchParams : draftParams;

    const pushedHistoryRef = useRef(false);

    useEffect(() => {
        if (!isOpenMenu) return;

        window.history.pushState({ filterSheet: true }, "");
        pushedHistoryRef.current = true;

        const handlePopState = () => {
            pushedHistoryRef.current = false;
            setIsOpenMenu(false);
        };

        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, [isOpenMenu]);

    const closeSidebar = () => {
        if (pushedHistoryRef.current) {
            pushedHistoryRef.current = false;
            window.history.back();
        }
        setIsOpenMenu(false);
    };

    const applyAndClose = () => {
        pushedHistoryRef.current = false;
        setSearchParams(draftParams);
        setIsOpenMenu(false);
    };

    // No more manual comma-splitting -- URLSearchParams.forEach() already
    // gives one callback per key/value pair, including each duplicate
    // entry for a repeated key, so this just works directly now.
    const appliedFilters = [];
    effectiveParams.forEach((value, key) => {
        if (!excludeParams.includes(key) && value) {
            appliedFilters.push({ key, value });
        }
    });

    const handleFilterChange = (filterName, optionValue) => {
        const updater = (prevParams) => {
            const newParams = new URLSearchParams(prevParams);
            const currentValues = newParams.getAll(filterName);
            const isSelected = currentValues.includes(optionValue);

            const updated = isSelected
                ? currentValues.filter(val => val !== optionValue)
                : [...currentValues, optionValue];

            newParams.delete(filterName); // clear all existing entries for this key first
            updated.forEach(val => newParams.append(filterName, val)); // then re-add the correct set

            newParams.set('page', '1');
            return newParams;
        };

        if (isDesktop) setSearchParams(updater);
        else setDraftParams(updater);
    };

    const clearAllFilters = () => {
        const clearedFrom = (prevParams) => {
            const newParams = new URLSearchParams();
            prevParams.forEach((value, key) => {
                if (excludeParams.includes(key)) newParams.set(key, value);
            });
            newParams.set('page', '1');
            return newParams;
        };

        if (!isDesktop) setDraftParams(clearedFrom);
        setSearchParams(clearedFrom);
    };

    const handleCategoryLinkClick = () => {
        setIsOpenMenu(false);
    };

    return (
        <>
            <div
                style={{ scrollbarWidth: "thin" }}
                className={`fixed inset-0 z-100 bg-white flex flex-col space-y-1 overflow-y-auto transition-transform duration-300 ${isOpenMenu ? "translate-x-0" : "translate-x-full"} lg:translate-x-0 lg:inset-auto lg:z-1 lg:sticky lg:top-20 lg:h-[calc(100vh-88px)] lg:w-70 lg:shrink-0 lg:rounded-md lg:border lg:border-gray-100 lg:shadow-lg px-4`}
            >

                <div className='flex items-center justify-between py-3 mb-1 lg:pt-5 sticky top-0 bg-white z-10'>
                    <div className='flex items-center gap-2'>
                        <HiOutlineAdjustmentsHorizontal className='text-gray-700' size={17} />
                        <span className='text-sm font-bold text-gray-900'>Filters</span>
                        {appliedFilters.length > 0 && (
                            <span className='flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-primary-500 text-white text-mobile-2 font-bold'>
                                {appliedFilters.length}
                            </span>
                        )}
                    </div>
                    <div className='flex items-center gap-3'>
                        {appliedFilters.length > 0 && (
                            <button onClick={clearAllFilters} className='cursor-pointer text-xs font-semibold text-primary-600 hover:text-primary-700'>
                                Clear all
                            </button>
                        )}
                        <IconButton className='lg:hidden! p-1!' size='small' onClick={closeSidebar}>
                            <FaXmark className='text-gray-700 text-sm' />
                        </IconButton>
                    </div>
                </div>

                {appliedFilters.length > 0 && (
                    <div className='flex flex-wrap gap-1.5 pb-4'>
                        {appliedFilters.map((filter, index) => (
                            <button
                                key={`${filter.key}-${filter.value}-${index}`}
                                onClick={() => handleFilterChange(filter.key, filter.value)}
                                className='cursor-pointer group flex items-center gap-1.5 text-xs font-medium bg-primary-50 text-primary-500 border border-primary-100 rounded-full pl-3 pr-2 py-1.5 hover:bg-primary-100 transition-colors'
                            >
                                {filter.value}
                                <FaXmark className='text-9px text-primary-400 group-hover:text-primary-600' />
                            </button>
                        ))}
                    </div>
                )}

                {sub_category?.length > 0 && (
                    <div className='border-b border-gray-200 '>
                        <button
                            onClick={() => setIsCategoryOpen(prev => !prev)}
                            className='cursor-pointer py-3 w-full flex items-center justify-between text-left'
                        >
                            <span className='text-[13px] font-medium text-zinc-800'>{category_name}</span>
                            <FaAngleDown className={`text-mobile-2 text-gray-400 transition-transform duration-200 ${isCategoryOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isCategoryOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: "easeInOut" }}
                                    className="overflow-hidden pt-1"
                                >
                                    <ul className='pb-2 space-y-0.5'>
                                        {sub_category.map(category => (
                                            <li key={category.uid}>
                                                <Link
                                                    to={`/products/${category.slug}`}
                                                    onClick={handleCategoryLinkClick}
                                                    className='block rounded-md px-1.5 py-1.5 text-[13px] text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors'
                                                >
                                                    {category.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {availableFilters.map((filter) => {
                    // 🔧 was: (effectiveParams.get(filter.filterName) || '').split(',').filter(Boolean)
                    const activeValuesArray = effectiveParams.getAll(filter.filterName);
                    return (
                        <FilterGroup
                            key={filter.filterName}
                            filter={filter}
                            activeValuesArray={activeValuesArray}
                            isExpanded={expandedFilterName === filter.filterName}
                            onToggleExpand={() => setExpandedFilterName(prev => prev === filter.filterName ? null : filter.filterName)}
                            onOptionToggle={handleFilterChange}
                        />
                    );
                })}

                <div className='lg:hidden mt-auto sticky bottom-0 bg-white border-t border-gray-100 py-3 -mx-4 px-4 flex gap-2'>
                    {appliedFilters.length > 0 && (
                        <button
                            onClick={clearAllFilters}
                            className='cursor-pointer flex-1 px-2 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-gray-700'
                        >
                            Clear
                        </button>
                    )}
                    <button
                        onClick={applyAndClose}
                        className='cursor-pointer flex-1 px-2 py-2.5 rounded-full bg-gray-900 text-white text-xs font-semibold'
                    >
                        Show results
                    </button>
                </div>

            </div>
        </>
    );
};

export default Sidebar;
