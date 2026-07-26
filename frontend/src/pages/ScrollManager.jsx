
import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
}

const STABLE_DELAY = 150;
const MAX_WAIT = 3000;

const ScrollManager = () => {
    const location = useLocation();
    const navigationType = useNavigationType();
    const locationKeyRef = useRef(location.key);
    locationKeyRef.current = location.key;

    // Continuous save — jab bhi user scroll kare, current position turant save ho
    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                sessionStorage.setItem(`scroll:${locationKeyRef.current}`, window.scrollY);
                ticking = false;
            });
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        // Tab close/refresh se theek pehle bhi ek final save (extra safety)
        window.addEventListener("beforeunload", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("beforeunload", onScroll);
        };
    }, []);

    // Restore logic
    useEffect(() => {
        if (navigationType !== "POP") {
            window.scrollTo(0, 0);
            return;
        }

        const saved = sessionStorage.getItem(`scroll:${location.key}`);
        if (!saved) {
            window.scrollTo(0, 0);
            return;
        }

        const target = parseInt(saved, 10);
        document.documentElement.style.visibility = "hidden";

        let stableTimer;
        let hardTimeout;
        let done = false;

        const restore = () => {
            if (done) return;
            done = true;
            window.scrollTo(0, target);
            document.documentElement.style.visibility = "visible";
            observer.disconnect();
            clearTimeout(stableTimer);
            clearTimeout(hardTimeout);
        };

        const observer = new ResizeObserver(() => {
            clearTimeout(stableTimer);
            stableTimer = setTimeout(restore, STABLE_DELAY);
        });
        observer.observe(document.body);

        stableTimer = setTimeout(restore, STABLE_DELAY);
        hardTimeout = setTimeout(restore, MAX_WAIT);

        return () => {
            document.documentElement.style.visibility = "visible";
            observer.disconnect();
            clearTimeout(stableTimer);
            clearTimeout(hardTimeout);
        };
    }, [location.key, navigationType]);

    return null;
};

export default ScrollManager;