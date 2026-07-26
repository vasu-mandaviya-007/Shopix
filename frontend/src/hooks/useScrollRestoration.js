// import { useEffect, useRef } from "react";
// import { useLocation, useNavigationType } from "react-router-dom";

// if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
//     window.history.scrollRestoration = "manual";
// }

// // ready=true hone tak scroll restore hold karta hai — isse
// // skeleton ke upar jump nahi hota, sirf final content pe hi hota hai.
// export function useScrollRestoration(ready) {
//     const location = useLocation();
//     const navigationType = useNavigationType();
//     const restoredRef = useRef(false);

//     useEffect(() => {
//         restoredRef.current = false;
//     }, [location.key]);

//     useEffect(() => {
//         const onScroll = () => {
//             sessionStorage.setItem(`scroll:${location.key}`, window.scrollY);
//         };
//         window.addEventListener("scroll", onScroll, { passive: true });
//         return () => window.removeEventListener("scroll", onScroll);
//     }, [location.key]);

//     useEffect(() => {
//         if (navigationType !== "POP") return; // PUSH already ScrollManager top kar chuka
//         if (!ready || restoredRef.current) return;

//         restoredRef.current = true;
//         const saved = sessionStorage.getItem(`scroll:${location.key}`);
//         if (saved) {
//             window.scrollTo(0, parseInt(saved, 10));
//         }
//     }, [ready, navigationType, location.key]);
// }