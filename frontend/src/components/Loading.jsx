
import React from 'react'
import { ImSpinner3 } from "react-icons/im";
import { AiOutlineLoading3Quarters } from 'react-icons/ai'

/**
 * variant: "loader" | "spinner"
 * fullScreen: true → poori screen center me overlay (PrivateRoute jaise cases ke liye)
 * color: tailwind text-color class, default blue
 * label: screen-reader ke liye text (accessibility)
 */
const Loading = ({
    size = 20,
    variant = "loader",
    color = "text-blue-700",
    fullScreen = false,
    label = "Loading...",
    className = "",
}) => {

    const spinner =
        variant === "spinner"
            ? <ImSpinner3 size={size} className={`${color} ${className} animate-spin`} />
            : <AiOutlineLoading3Quarters size={size} className={`${color} ${className} animate-spin [animation-duration:.8s]`} />

    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex justify-center items-center ${fullScreen ? "min-h-[calc(100vh-72px)]" : "my-5"}`}
        >
            {spinner}
            <span className="sr-only">{label}</span>
        </div>
    )
}

export default Loading;




// import React from 'react';

// // Slim top-loading bar — GitHub/YouTube/Notion jaisa pattern.
// // Full-page spinner ke bajaye subtle indicator, jo route content
// // area ko poora block nahi karta.
// const Loading = () => {
//     return (
//         <div className="fixed top-0 left-0 right-0 h-0.75 z-9999 overflow-hidden bg-transparent">
//             <div className="h-full w-1/3 bg-slate-800 rounded-r-full animate-[loading-slide_1.1s_ease-in-out_infinite]" />
//         </div>
//     );
// };

// export default Loading;