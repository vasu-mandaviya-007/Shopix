// import React from 'react'

// /**
//  * Consistent section heading used across Home page sections
//  * (Category, Brand, Deals of the Day, Featured Products).
//  *
//  * Signature: a short colored accent bar under the title instead of a
//  * full-width hairline — reads intentional, ties into the brand's
//  * display typeface (Space Grotesk, same as the login page) instead of
//  * a generic bordered-box look.
//  *
//  * `accent`  — Tailwind gradient classes for the underline bar. Defaults
//  *             to the brand blue; pass a different one per section if it
//  *             should carry a different mood (e.g. red/orange for urgency).
//  * `right`   — extra content on the right side of the header row
//  *             (e.g. Deals of the Day's countdown + item count).
//  */
// const SectionHeading = ({
//     title,
//     subtitle,
//     right,
//     accent = 'bg-linear-to-r from-primary-500 to-primary-300',
//     className = "",
// }) => (
//     <div className={`mb-5 sm:mb-7 lg:mb-9 flex items-end justify-between gap-4 ${className}`}>
//         <div>
//             <h2 className="login-display font-bold text-xl sm:text-2xl lg:text-[28px] text-gray-900 tracking-tight leading-none">
//                 {title}
//             </h2>
//             <span className={`mt-2.5 block h-[3px] w-9 rounded-full ${accent}`} />
//             {subtitle && (
//                 <p className="hidden sm:block text-xs text-gray-400 font-medium mt-2.5">
//                     {subtitle}
//                 </p>
//             )}
//         </div>

//         {right && (
//             <div className="flex items-center gap-3 shrink-0 pb-0.5">
//                 {right}
//             </div>
//         )}
//     </div>
// )

// export default SectionHeading




import React from 'react'

/**
 * Consistent section heading used across Home page sections
 * (Category, Brand, Deals of the Day, Featured Products).
 *
 * Kept deliberately plain — bold dark text, no accent bar, no
 * borders, no display-font swap. Flipkart/Amazon style: the
 * heading does its job (label the section) and gets out of the way.
 *
 * `right` — extra content on the right side of the header row
 *           (e.g. Deals of the Day's countdown + item count).
 */
const SectionHeading = ({ title, subtitle, right, className = "" }) => (

    <div className={`mb-3 sm:mb-4 lg:mb-5 flex items-center justify-between gap-4 ${className}`}>
        <div>
            <h2 className="font-bold text-base sm:text-lg lg:text-2xl text-gray-900">
                {title}
            </h2>
            {subtitle && (
                <p className="hidden sm:block text-xs text-gray-400 font-medium mt-0.5">
                    {subtitle}
                </p>
            )}
        </div>

        {right && (
            <div className="flex items-center gap-3 shrink-0">
                {right}
            </div>
        )}
    </div>
)

export default SectionHeading