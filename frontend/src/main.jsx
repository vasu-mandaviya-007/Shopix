import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ShopProvider } from "./context/ShopContext.jsx";
import { ToastContainer } from "react-toastify";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { createTheme, ThemeProvider } from '@mui/material/styles'; 

import theme from "./assets/theme/index.js"


const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(

  <GoogleOAuthProvider clientId="792264098314-fp421iu05keo8jbm85tshd2oluu7mers.apps.googleusercontent.com">

        <QueryClientProvider client={queryClient}>

          <ThemeProvider theme={theme}>

            <App />

            <ToastContainer
              pauseOnFocusLoss={false} 
              theme="dark"
              autoClose={3000}
              position="bottom-center"
            />

          </ThemeProvider>

        </QueryClientProvider>

  </GoogleOAuthProvider>,

);
