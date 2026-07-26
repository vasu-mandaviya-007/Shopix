// import React, { useRef, useState } from "react";



// export const CustomOtpInput = ({ value, onChange, length = 6, disabled }) => {

//     const inputsRef = useRef([]);
//     const [shake, setShake] = useState(false);

//     const digits = Array.from({ length }, (_, i) => value[i] || '');

//     const focusAt = (idx) => {
//         const el = inputsRef.current[idx];
//         if (el) { el.focus(); el.select(); }
//     };

//     const triggerShake = () => {
//         setShake(true);
//         setTimeout(() => setShake(false), 450);
//     };

//     const handleKeyDown = (e, idx) => {

//         if (e.key === 'Backspace') {
//             e.preventDefault();
//             const next = [...digits];
//             if (next[idx]) {
//                 next[idx] = '';
//                 onChange(next.join(''));
//             } else if (idx > 0) {
//                 next[idx - 1] = '';
//                 onChange(next.join(''));
//                 focusAt(idx - 1);
//             }
//             return;
//         }

//         if (e.key === 'ArrowLeft' && idx > 0) { e.preventDefault(); focusAt(idx - 1); return; }

//         if (e.key === 'ArrowRight' && idx < length - 1) { e.preventDefault(); focusAt(idx + 1); return; }

//     };

//     const handleInput = (e, idx) => {
//         const raw = e.target.value.replace(/\D/g, '');
//         if (!raw) return;

//         if (raw.length > 1) {
//             const next = [...digits];
//             let cursor = idx;
//             for (let i = 0; i < raw.length && cursor < length; i++, cursor++) {
//                 next[cursor] = raw[i];
//             }
//             onChange(next.join(''));
//             focusAt(Math.min(idx + raw.length, length - 1));
//             return;
//         }

//         const next = [...digits];
//         next[idx] = raw[0];
//         onChange(next.join(''));
//         if (idx < length - 1) focusAt(idx + 1);
//     };

//     const handlePaste = (e) => {
//         e.preventDefault();
//         const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
//         if (!pasted) return;
//         const next = Array.from({ length }, (_, i) => pasted[i] || '');
//         onChange(next.join(''));
//         focusAt(Math.min(pasted.length, length - 1));
//     };

//     return (

//         <div className={`otp-input-wrapper${shake ? ' shake' : ''}`} onPaste={handlePaste}>

//             {Array.from({ length }, (_, idx) => (

//                 <React.Fragment key={idx}>

//                     <div className="otp-cell">

//                         <input
//                             ref={(el) => (inputsRef.current[idx] = el)}
//                             type="text"
//                             inputMode="numeric"
//                             pattern="[0-9]*"
//                             maxLength={1}
//                             value={digits[idx]}
//                             disabled={disabled}
//                             autoFocus={idx === 0}
//                             className={digits[idx] ? 'filled' : ''}
//                             onChange={(e) => handleInput(e, idx)}
//                             onKeyDown={(e) => handleKeyDown(e, idx)}
//                             onFocus={(e) => e.target.select()}
//                             aria-label={`OTP digit ${idx + 1}`}
//                         />

//                     </div>

//                 </React.Fragment>

//             ))}

//         </div>

//     );

// };




import { useRef } from "react";

export const CustomOtpInput = ({ value, onChange, length = 6, disabled = false, error = false }) => {
    const inputRefs = useRef([]);
    const digits = Array.from({ length }, (_, i) => value[i] || "");

    const focusInput = (index) => {
        const el = inputRefs.current[index];
        if (el) {
            el.focus();
            el.select();
        }
    };

    const updateValue = (newDigits) => {
        onChange(newDigits.join("").slice(0, length));
    };

    const handleChange = (e, index) => {
        const char = e.target.value.replace(/\D/g, "").slice(-1);
        const newDigits = [...digits];

        if (!char) {
            newDigits[index] = "";
            updateValue(newDigits);
            return;
        }

        newDigits[index] = char;
        updateValue(newDigits);

        if (index < length - 1) {
            focusInput(index + 1);
        } else {
            inputRefs.current[index]?.blur();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            e.preventDefault();
            const newDigits = [...digits];
            if (digits[index]) {
                newDigits[index] = "";
                updateValue(newDigits);
            } else if (index > 0) {
                newDigits[index - 1] = "";
                updateValue(newDigits);
                focusInput(index - 1);
            }
            return;
        }
        if (e.key === "ArrowLeft" && index > 0) {
            e.preventDefault();
            focusInput(index - 1);
        }
        if (e.key === "ArrowRight" && index < length - 1) {
            e.preventDefault();
            focusInput(index + 1);
        }
    };

    const handlePaste = (e, index) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
        if (!pasted) return;

        const newDigits = [...digits];
        let cursor = index;
        for (let i = 0; i < pasted.length && cursor < length; i++) {
            newDigits[cursor] = pasted[i];
            cursor++;
        }
        updateValue(newDigits);
        focusInput(Math.min(cursor, length - 1));
    };

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2 sm:gap-2.5 justify-center w-full">
                {digits.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        value={digit}
                        disabled={disabled}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        onPaste={(e) => handlePaste(e, index)}
                        onFocus={(e) => e.target.select()}
                        className={`clerk-otp-input ${error ? "error" : ""}`}
                    // className={`clerk--otp-input w-10 h-11 sm:w-12 sm:h-13 text-lg font-bold! text-center transition-all! duration-150! ${error
                    //         ? "border-[#EF4444]! text-[#EF4444]! bg-[#FEF2F2] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]!"
                    //         : "text-[#1F2124] bg-white focus:shadow-[0_0_0_3px_rgba(0,0,0,0.1)]!"
                    //     } disabled:opacity-60 disabled:cursor-not-allowed`}
                    />
                ))}
            </div>

            {error && (
                <div className="flex items-center gap-1.5 mt-1">
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="shrink-0">
                        <circle cx="10" cy="10" r="10" fill="#EF4444" />
                        <path d="M10 5.5v5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx="10" cy="13.5" r="1" fill="white" />
                    </svg>
                    <span className="login-body text-sm font-medium text-[#EF4444]">
                        Incorrect code
                    </span>
                </div>
            )}
        </div>
    );
};