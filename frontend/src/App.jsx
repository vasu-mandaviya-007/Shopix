import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from './RootLayout';
import PublicRoute from './routes/PublicRoute';
import PrivateRoute from './routes/PrivateRoute';

import Home from './features/home/Home';
import Login from './features/auth/Login';
import OAuthCallback from './features/auth/OAuthCallback';
import ShopPage from './features/shop/ShopPage';
import ProductDetails from './features/product/ProductDetails';
import CartPage from './features/cart/CartPage'; 
import WishlistPage from './features/wishlist/WishlistPage';
import ProfileDashbord from './features/profile/ProfileDashbord';
import Profile from './features/profile/Profile';
import MyOrders from './features/orders/MyOrders';
import MyAddresses from './features/addresses/MyAddresses';
import OrderDetails from './features/orders/OrderDetails';
import Checkout from './features/checkout/Checkout';
import CheckoutSuccess from './features/checkout/CheckoutSuccess';
import AddProduct from './Admin/AddProduct';
import AddVariant from './Admin/AddVariant';
import ProductListSkeleton from './components/skeleton/ProductListSkeleton';
import NotFound from './pages/NotFound';
import ErrorPage from './pages/ErrorPage';

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        // 🆕 Catches thrown errors (loader/render crashes) anywhere under this
        // route. Without this, React Router falls back to its own bare-bones
        // "Unexpected Application Error!" screen.
        errorElement: <ErrorPage />,
        children: [
            { path: '/', element: <Home /> },  
            { path: '/login', element: <PublicRoute><Login /></PublicRoute> }, 
            { path: '/oauth/callback', element: <OAuthCallback /> },

            { path: '/products', element: <ShopPage /> },
            { path: '/products/:slug', element: <ShopPage /> },
            { path: '/product/:slug', element: <ProductDetails /> },

            { path: '/cart', element: <CartPage /> },
            { path: '/wishlist', element: <WishlistPage /> },

            {
                path: '/profile',
                element: <PrivateRoute><ProfileDashbord /></PrivateRoute>,
                children: [
                    { index: true, element: <Profile /> },
                    { path: 'info', element: <Profile /> },
                    { path: 'orders', element: <MyOrders /> },
                    { path: 'address', element: <MyAddresses /> },
                ],
            },

            { path: '/order_details/:order_id', element: <PrivateRoute><OrderDetails /></PrivateRoute> },
            { path: '/checkout/address', element: <PrivateRoute><Checkout /></PrivateRoute> },
            { path: '/checkout/success', element: <PrivateRoute><CheckoutSuccess /></PrivateRoute> },

            { path: '/add-product', element: <AddProduct /> },
            { path: '/add-variant', element: <AddVariant /> },

            { path: '*', element: <NotFound /> },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;