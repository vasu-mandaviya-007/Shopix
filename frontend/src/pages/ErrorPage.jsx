import React from 'react';
import { useNavigate, useRouteError, isRouteErrorResponse } from 'react-router-dom';
import { Button } from '@mui/material';
import { FaHome, FaRedo } from 'react-icons/fa';

// Catches: (1) actual thrown errors from loaders/renders, and (2) as a
// fallback, any route-level error response that doesn't match the explicit
// `path: '*'` NotFound route (e.g. errors thrown before the layout mounts).
const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    const status = isRouteErrorResponse(error) ? error.status : null;
    const isNotFound = status === 404;

    if (import.meta.env?.DEV) {
        console.error("Route error:", error);
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-white">
            <div className="max-w-lg w-full text-center">
                <p className="text-[100px] sm:text-[140px] font-extrabold text-gray-100 leading-none select-none">
                    {isNotFound ? '404' : ':('}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 -mt-6 sm:-mt-10">
                    {isNotFound ? 'Page not found' : 'Something went wrong'}
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-3 mb-8 font-medium">
                    {isNotFound
                        ? "The page you're looking for doesn't exist or may have been moved."
                        : "We hit an unexpected error. Please try again — if it keeps happening, let us know."}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                        onClick={() => navigate('/')}
                        variant="contained"
                        startIcon={<FaHome />}
                        className="rounded-full! px-6! py-2.5! capitalize! shadow-none!"
                    >
                        Back to Home
                    </Button>
                    {!isNotFound && (
                        <Button
                            onClick={() => { setTimeout(() => { window.location.reload() }, 300) }}
                            variant="outlined"
                            startIcon={<FaRedo />}
                            className="rounded-full! px-6! py-2.5! capitalize!"
                        >
                            Reload Page
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;