

import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Loading from '../components/Loading.jsx';
import { useAuthStore } from '../store/authStore.js';

const PrivateRoute = ({ children }) => {

    const user = useAuthStore((state) => state.user);
    // const authLoading = useAuthStore((state) => state.authLoading);
    const hasCheckedAuth = useAuthStore((state) => state.hasCheckedAuth);
    const location = useLocation();

    if (user) {
        return children;
    }

    if (!hasCheckedAuth) {
        return (
            <Loading fullScreen size={30} />
        );
    }

    // if (!user) {
    return (
        <Navigate
            to="/login"
            state={{ from: location.pathname + location.search }}
            replace
        />
    );
    // }

    return children;
};

export default PrivateRoute;