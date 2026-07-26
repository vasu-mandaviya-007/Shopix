// import React, { useEffect, useRef } from "react";
// import { Button } from "@mui/material";
// import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
// import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";

// /**
//  * Reusable confirmation dialog.
//  *
//  * @param {"primary"|"danger"} variant - visual tone of the confirm button
//  *   and icon. Use "danger" for destructive actions (delete, clear cart,
//  *   cancel order, etc.), "primary" for everything else.
//  */
// const ConfirmDialog = ({
//     open,
//     title = "Confirm Action",
//     message = "Are you sure?",
//     confirmText = "Confirm",
//     cancelText = "Cancel",
//     onConfirm,
//     onCancel,
//     loading = false,
//     disabled = false,
//     variant = "primary",
//     loadingText,
// }) => {
//     const cancelBtnRef = useRef(null);
//     const isInteractive = !disabled && !loading;

//     // Focus the (safer) cancel button as soon as the dialog opens, and
//     // restore body scroll/keyboard behavior when it closes.
//     useEffect(() => {
//         if (!open) return;

//         cancelBtnRef.current?.focus();

//         // Locking scroll removes the scrollbar, which shifts the whole
//         // page content sideways. Compensate by adding back that exact
//         // width as padding so nothing visibly moves.
//         const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
//         const originalOverflow = document.body.style.overflow;
//         const originalPaddingRight = document.body.style.paddingRight;

//         document.body.style.overflow = "hidden";
//         if (scrollbarWidth > 0) {
//             document.body.style.paddingRight = `${scrollbarWidth}px`;
//         }

//         const handleKeyDown = (e) => {
//             if (e.key === "Escape" && isInteractive) {
//                 onCancel();
//             }
//         };
//         document.addEventListener("keydown", handleKeyDown);

//         return () => {
//             document.body.style.overflow = originalOverflow;
//             document.body.style.paddingRight = originalPaddingRight;
//             document.removeEventListener("keydown", handleKeyDown);
//         };
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [open, isInteractive]);

//     if (!open) return null;

//     const handleCancel = () => {
//         if (isInteractive) {
//             onCancel();
//         }
//     };

//     const isDanger = variant === "danger";
//     const Icon = isDanger ? WarningAmberRoundedIcon : HelpOutlineRoundedIcon;

//     return (
//         <div
//             className="fixed inset-0 top-0 left-0 z-100 flex items-center justify-center px-4"
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="confirm-dialog-title"
//             aria-describedby="confirm-dialog-message"
//         >
//             {/* Overlay */}
//             <div
//                 className="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity animate-fadeIn"
//                 onClick={handleCancel}
//             />

//             {/* Dialog */}
//             <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-scaleIn">
//                 <div className="flex items-start gap-3">
//                     <div
//                         className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isDanger ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
//                             }`}
//                     >
//                         <Icon fontSize="small" />
//                     </div>

//                     <div className="flex-1 min-w-0">
//                         <h2 id="confirm-dialog-title" className="text-lg font-semibold text-gray-900">
//                             {title}
//                         </h2>
//                         <p id="confirm-dialog-message" className="mt-1.5 text-sm text-gray-600 leading-relaxed">
//                             {message}
//                         </p>
//                     </div>
//                 </div>

//                 <div className="mt-6 flex justify-end gap-3">
//                     <Button
//                         ref={cancelBtnRef}
//                         variant="outlined"
//                         onClick={handleCancel}
//                         disabled={disabled || loading}
//                         className="border border-gray-300! text-gray-700! hover:bg-gray-100! disabled:bg-gray-100! disabled:opacity-40!"
//                         sx={{ fontWeight: 500, borderRadius: 1.5 }}
//                     >
//                         {cancelText}
//                     </Button>

//                     <Button
//                         variant="contained"
//                         color={isDanger ? "error" : "primary"}
//                         loading={loading}
//                         loadingPosition="start"
//                         onClick={onConfirm}
//                         disabled={disabled || loading}
//                         sx={{ fontWeight: 500, borderRadius: 1.5 }}
//                     >
//                         {loading ? (loadingText || `${confirmText}...`) : confirmText}
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ConfirmDialog;










import React, { useEffect, useRef } from "react";
import { Button } from "@mui/material";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

/**
 * Reusable confirmation dialog.
 *
 * @param {"primary"|"danger"} variant - visual tone of the confirm button
 *   and icon. Use "danger" for destructive actions (delete, clear cart,
 *   cancel order, etc.), "primary" for everything else.
 */
const ConfirmDialog = ({
    open,
    title = "Confirm Action",
    message = "Are you sure?",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    loading = false,
    disabled = false,
    variant = "primary",
    loadingText,
}) => {
    const cancelBtnRef = useRef(null);
    const isInteractive = !disabled && !loading;
    const isDanger = variant === "danger";

    useEffect(() => {
        if (!open) return;

        cancelBtnRef.current?.focus();

        // Locking scroll removes the scrollbar, which shifts the whole
        // page content sideways. Compensate by adding back that exact
        // width as padding so nothing visibly moves.
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        const originalOverflow = document.body.style.overflow;
        const originalPaddingRight = document.body.style.paddingRight;

        document.body.style.overflow = "hidden";
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }

        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isInteractive) {
                onCancel();
            }
        };
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = originalOverflow;
            document.body.style.paddingRight = originalPaddingRight;
            document.removeEventListener("keydown", handleKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, isInteractive]);

    if (!open) return null;

    const handleCancel = () => {
        if (isInteractive) onCancel();
    };

    const Icon = isDanger ? WarningRoundedIcon : HelpOutlineRoundedIcon;

    return (
        <div
            className="cd-root fixed inset-0 z-100 flex items-center justify-center px-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            aria-describedby="confirm-dialog-message"
        >

            {/* Overlay */}
            <div
                className="cd-overlay absolute inset-0 bg-slate-900/55 backdrop-blur-sm"
                onClick={handleCancel}
            />

            {/* Card */}
            <div className="cd-card relative w-full max-w-sm rounded-2xl bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.35)] ring-1 ring-black/5 overflow-hidden">
                {/* accent bar */}
                <div
                    className={`h-1 w-full ${isDanger
                            ? "bg-linear-to-r from-red-500 to-rose-400"
                            : "bg-linear-to-r from-[#2874f0] to-sky-400"
                        }`}
                />

                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={!isInteractive}
                    aria-label="Close"
                    className="cd-close cursor-pointer absolute top-3.5 right-3.5 w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 disabled:opacity-30"
                >
                    <CloseRoundedIcon sx={{ fontSize: 17 }} />
                </button>

                <div className="px-6 pt-6 pb-5">
                    <div
                        className={`cd-icon-ring ${isDanger ? "danger" : ""} w-12 h-12 rounded-full flex items-center justify-center ${isDanger
                                ? "bg-red-50 text-red-600"
                                : "bg-blue-50 text-[#2874f0]"
                            }`}
                    >
                        <Icon sx={{ fontSize: 24 }} />
                    </div>

                    <h2
                        id="confirm-dialog-title"
                        className="mt-4 text-[17px] font-bold text-gray-900 tracking-tight"
                    >
                        {title}
                    </h2>
                    <p
                        id="confirm-dialog-message"
                        className="mt-1.5 text-[13.5px] text-gray-500 leading-relaxed"
                    >
                        {message}
                    </p>
                </div>

                <div className="px-6 pb-6 flex gap-2.5">
                    <Button
                        ref={cancelBtnRef}
                        fullWidth
                        variant="outlined"
                        onClick={handleCancel}
                        disabled={disabled || loading}
                        className="cd-btn-cancel border-gray-200! text-gray-700! hover:bg-gray-50! disabled:opacity-40!"
                        sx={{ fontWeight: 600, borderRadius: 2.5, textTransform: "none", py: 1 }}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        fullWidth
                        variant="contained"
                        disableElevation
                        color={isDanger ? "error" : "primary"}
                        loading={loading}
                        loadingPosition="start"
                        onClick={onConfirm}
                        disabled={disabled || loading}
                        className="cd-btn-confirm"
                        sx={{
                            fontWeight: 600,
                            borderRadius: 2.5,
                            textTransform: "none",
                            py: 1,
                            ...(!isDanger && {
                                backgroundColor: "#2874f0",
                                "&:hover": { backgroundColor: "#1f5fd0" },
                            }),
                        }}
                    >
                        {loading ? (loadingText || `${confirmText}...`) : confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;