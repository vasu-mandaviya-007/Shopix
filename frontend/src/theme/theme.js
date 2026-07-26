

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#2874F0',      // Blue — Add to Cart, links, active/selected states
            light: '#5B9AFF',
            dark: '#1D5FD1',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#F97316',      // Orange — Buy Now, urgent CTAs (contrasts well against blue)
            light: '#FB923C',
            dark: '#EA580C',
            contrastText: '#ffffff', 
        },
        success: {
            main: '#059669',      // Discounts, in-stock, success toasts
        },
        // error: {
        //     main: '#dc2626',      // Out of stock, validation errors, remove actions
        // },
        warning: {
            main: '#f59e0b',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f8fafc',   // App ka overall page background
            paper: '#ffffff',     // Cards, modals, dropdowns
        },
        text: {
            primary: '#0f172a',
            secondary: '#64748b',
        },
    },

    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        button: {
            textTransform: 'none', // MUI ka default ALL CAPS button text band kiya — ab sab jagah normal case
            fontWeight: 600,
        },
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 6,
                },
                contained: {
                    boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)',       // normal state — bahut subtle
                    '&:hover': {
                        boxShadow: '0 4px 10px rgba(15, 23, 42, 0.12)',   // hover par thoda aur uthta hua
                    },
                },
            },

            // 🌟 Custom Variants
            variants: [
                {
                    // Jab koi <Button variant="dark"> likhega, tab ye style apply hoga
                    props: { variant: 'dark' },
                    style: ({ theme }) => ({
                        backgroundColor: '#0f172a', // Slate 900
                        color: '#ffffff',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',

                        '&:hover': {
                            backgroundColor: '#1e293b', // Slate 800
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        },

                        '&.Mui-disabled': {
                            backgroundColor: 'rgba(0, 0, 0, 0.12)',
                            color: 'rgba(0, 0, 0, 0.26)',
                            boxShadow: 'none',
                        },

                        [theme.breakpoints.down('sm')]: {
                            padding: '4px 6px',
                            fontSize: '10px',
                            minWidth: 'unset',
                        },
                    }),
                },

                // variant="dark" + size="large" combo
                {
                    props: { variant: 'dark', size: 'large' },
                    style: {
                        padding: '12px 24px',
                        fontSize: '16px',
                    },
                },

                // variant="dark" + size="small" combo
                {
                    props: { variant: 'dark', size: 'small' },
                    style: {
                        padding: '6px 14px',
                        fontSize: '12px',
                        fontWeight: 600,
                        height: '32px',
                    },
                },
            ],
        },
    }, 
});

export default theme;