import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { FaHome, FaSearch } from 'react-icons/fa';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
            <div className="max-w-lg w-full text-center">
                <p className="text-[100px] sm:text-[140px] font-extrabold text-gray-100 leading-none select-none">
                    404
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 -mt-6 sm:-mt-10">
                    Page not found
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-3 mb-8 font-medium">
                    The page you're looking for doesn't exist or may have been moved.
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
                    <Button
                        onClick={() => navigate('/products')}
                        variant="outlined"
                        startIcon={<FaSearch />}
                        className="rounded-full! px-6! py-2.5! capitalize!"
                    >
                        Browse Products
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;