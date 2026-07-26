import React from 'react'
import { useContext } from 'react'
// import { AuthContext } from '../context/AuthContext'
import { Navigate, useLocation } from "react-router-dom";
import Loading from '../components/Loading';
import { useAuthStore } from '../store/authStore';

const PublicRoute = ({ children }) => {

    // const { user, authLoading } = useContext(AuthContext)

    const user = useAuthStore((state) => state.user);
    const hasCheckedAuth = useAuthStore((state) => state.hasCheckedAuth);
    const location = useLocation();

    if (!hasCheckedAuth) {
        return <Loading fullScreen  />;
    }

    return user ? <Navigate to="/" state={{ from: location.pathname }} replace /> : children

}

export default PublicRoute
