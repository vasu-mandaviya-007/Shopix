export const cacheUser = (user) => {
    localStorage.setItem("cached_user", JSON.stringify(user));
};

export const getCachedUser = () => {
    try {
        const data = localStorage.getItem("cached_user");
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};
 
export const clearCachedUser = () => {
    localStorage.removeItem("cached_user");
};

// 🔧 naya — sirf hint ke liye, koi sensitive data nahi
export const setLoggedInFlag = () => {
    localStorage.setItem("is_logged_in", "1");
};

export const getLoggedInFlag = () => {
    return localStorage.getItem("is_logged_in") === "1";
};

export const clearLoggedInFlag = () => {
    localStorage.removeItem("is_logged_in");
};