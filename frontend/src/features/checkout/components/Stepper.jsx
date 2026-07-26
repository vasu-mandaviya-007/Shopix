

// import {
//     FaShoppingCart,
//     FaMapMarkerAlt,
//     FaCreditCard,
//     FaCheck
// } from "react-icons/fa";
// import { FaClipboardList } from "react-icons/fa6";

// const steps = [
//     { id: 1, label: "Cart", icon: <FaShoppingCart /> },
//     { id: 2, label: "Address", icon: <FaMapMarkerAlt /> },
//     { id: 3, label: "Review", icon: <FaClipboardList /> },
//     { id: 4, label: "Payment", icon: <FaCreditCard /> },
//     { id: 5, label: "Done", icon: <FaCheck /> },
// ];

// export default function Stepper({ activeStep }) {

//     return (

//         <div className='mb-20 hidden md:flex  w-4/5 m-auto justify-between md:px-10 py-5 gap-8'>

//             {
//                 steps.map((step, index) => {

//                     const isCompleted = activeStep > step.id;
//                     const isCurrent = activeStep === step.id;
//                     const isPending = activeStep < step.id;

//                     return (
//                         <div key={index} className={`${step.id != 1 && 'flex-1'} ${(isCompleted || isCurrent) && "completed"} flex gap-8 items-center`}>
//                             {
//                                 step.id != 1 && (
//                                     <div className='progress-bar overflow-hidden w-full h-1.5 bg-gray-300 rounded-full'>
//                                         <div className={`h-full rounded-full ${(isCompleted || isCurrent) && "animate-fill w-full! bg-green-500"} ${isPending && (step.id == Math.min(activeStep + 1,4)) ? "w-1/2 bg-blue-500" : "w-0"}`}></div>
//                                     </div>
//                                 )
//                             }
//                             <div className='flex relative'>
//                                 <button className={`border border-gray-400 ${isCompleted ? "bg-green-600 text-white" : isCurrent ? "bg-blue-500 text-white outline-2 outline-blue-500 " : "text-gray-500"} rounded-full p-2 md:p-3 text-xs md:text-lg outline-offset-4`}> {step.icon} </button>
//                                 <div className='mt-3 flex flex-col gap-1 items-center absolute top-full left-1/2 -translate-x-1/2'>
//                                     <p className='font-semibold text-mobile-1 md:text-sm text-black/70'>{step.label}</p>
//                                     <span className={`text-mobile-1 md:text-xs w-fit text-nowrap px-2 py-1 md:px-4 md:py-1 rounded-full font-medium ${isCompleted ? "text-green-600 bg-green-100" : isCurrent ? "text-blue-500 bg-blue-100" : "text-gray-500 bg-gray-100" } `}> { isCompleted ? "Completed" : isCurrent ? "In Progress" : "Pending" } </span>
//                                 </div>
//                             </div>
//                         </div>
//                     )
//                 })
//             }


//         </div>
//     );
// }






import { Fragment } from "react";
import {
    FaShoppingCart,
    FaMapMarkerAlt,
    FaCreditCard,
    FaCheck
} from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa6";

const steps = [
    { id: 1, label: "Cart", icon: <FaShoppingCart /> },
    { id: 2, label: "Address", icon: <FaMapMarkerAlt /> },
    { id: 3, label: "Review", icon: <FaClipboardList /> },
    { id: 4, label: "Payment", icon: <FaCreditCard /> },
    { id: 5, label: "Done", icon: <FaCheck /> },
];


export default function Stepper({ activeStep }) {

    const currentStepData = steps.find(s => s.id === activeStep);

    return (
        <>
            {/* DESKTOP — unchanged */}
            <div className='mb-20 hidden md:flex w-4/5 m-auto justify-between md:px-10 py-5 gap-8'>
                {
                    steps.map((step, index) => {
                        const isCompleted = activeStep > step.id;
                        const isCurrent = activeStep === step.id;
                        const isPending = activeStep < step.id;

                        return (
                            <div key={index} className={`${step.id != 1 && 'flex-1'} ${(isCompleted || isCurrent) && "completed"} flex gap-8 items-center`}>
                                {
                                    step.id != 1 && (
                                        <div className='progress-bar overflow-hidden w-full h-1.5 bg-gray-300 rounded-full'>
                                            <div className={`h-full rounded-full ${(isCompleted || isCurrent) && "animate-fill w-full! bg-green-500"} ${isPending && (step.id == Math.min(activeStep + 1, 4)) ? "w-1/2 bg-blue-500" : "w-0"}`}></div>
                                        </div>
                                    )
                                }
                                <div className='flex relative'>
                                    <button className={`border border-gray-400 ${isCompleted ? "bg-green-600 text-white" : isCurrent ? "bg-blue-500 text-white outline-2 outline-blue-500 " : "text-gray-500"} rounded-full p-2 md:p-3 text-xs md:text-lg outline-offset-4`}> {step.icon} </button>
                                    <div className='mt-3 flex flex-col gap-1 items-center absolute top-full left-1/2 -translate-x-1/2'>
                                        <p className='font-semibold text-mobile-1 md:text-sm text-black/70'>{step.label}</p>
                                        <span className={`text-mobile-1 md:text-xs w-fit text-nowrap px-2 py-1 md:px-4 md:py-1 rounded-full font-medium ${isCompleted ? "text-green-600 bg-green-100" : isCurrent ? "text-blue-500 bg-blue-100" : "text-gray-500 bg-gray-100"} `}> {isCompleted ? "Completed" : isCurrent ? "In Progress" : "Pending"} </span>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>

            {/* MOBILE — compact Flipkart-style */}
            <div className="md:hidden mb-12 px-4 pt-2">
                <div className="flex items-center">
                    {
                        steps.map((step, index) => {

                            
                            const isCompleted = activeStep > step.id;
                            const isCurrent = activeStep === step.id;

                            
                            return (
                                step.label !== "Cart" && 
                                <Fragment key={step.id}>
                                    <div className="relative">
                                        <div
                                            className={`flex items-center justify-center w-7 h-7 shrink-0 rounded-full text-mobile-1 transition-all duration-300 ${isCompleted
                                                ? "bg-green-600 text-white"
                                                : isCurrent
                                                    ? "bg-blue-500 text-white ring-4 ring-blue-100"
                                                    : "bg-gray-200 text-gray-400"
                                                }`}
                                        >
                                            {isCompleted ? <FaCheck className="text-mobile-1" /> : step.icon}
                                        </div>
                                        <div className='mt-2 flex flex-col gap-1 items-center absolute top-full left-1/2 -translate-x-1/2'>
                                            <p className={`transition-all duration-300 ${isCurrent ? "text-xs font-bold" : "text-mobile-1 font-semibold "} text-black/70`}>{step.label}</p>
                                        </div>
                                    </div>

                                    {index < steps.length - 1 && (
                                        <div className="flex-1 h-1 mx-1 rounded-full overflow-hidden bg-gray-200">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${activeStep > step.id
                                                    ? "w-full bg-green-500"
                                                    : activeStep === step.id
                                                        ? "w-1/2 bg-blue-500"
                                                        : "w-0"
                                                    }`}
                                            />
                                        </div>
                                    )}
                                </Fragment>
                            )
                        })
                    }
                </div>

                {/* <div className="mt-2.5 flex items-center justify-center gap-1.5">
                    <span className="text-xs font-bold text-gray-800">
                        Step {activeStep} of {steps.length}
                    </span>
                    <span className="text-xs text-gray-400">·</span>
                    <span className="text-xs font-semibold text-blue-600">
                        {currentStepData?.label}
                    </span>
                </div> */}
            </div>
        </>
    );
}
