import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ScrollRestoration } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useAuthStore } from './store/authStore';
import { useCartStore } from './store/cartStore';
import BottomNav from './components/BottomNav';

const RootLayout = () => {

    const fetchUser = useAuthStore(state => state.fetchUser);
    const user = useAuthStore(state => state.user);
    const authLoading = useAuthStore(state => state.authLoading);
    const fetchCart = useCartStore(state => state.fetchCart);

    useEffect(() => { fetchUser(); }, [fetchUser]);
    useEffect(() => { if (!authLoading) fetchCart(); }, [user, authLoading, fetchCart]);

    return (
        <div className='min-h-dvh flex flex-col'>
            <Navbar />
            <main className="flex-1 flex flex-col"> 
                <Outlet /> 
            </main>
            <Footer />
            <BottomNav />
            <ScrollRestoration />
        </div>
    );
};

export default RootLayout;