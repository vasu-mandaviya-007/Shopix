/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// Material Dashboard 2 React helper functions
import pxToRem from "../functions/pxToRem";

// Material Dashboard 2 React base styles
import colors from "../base/colors";
import boxShadows from "../base/boxShadows";
import borders from "../base/borders";

const { transparent } = colors;
const { lg } = boxShadows;
const { borderRadius } = borders;

// z-index: 1300;
// box-shadow: rgba(0, 0, 0, 0.1) 0rem 0.625rem 0.9375rem -0.1875rem, rgba(0, 0, 0, 0.05) 0rem 0.25rem 0.375rem -0.125rem;
// padding: 0.5rem;
// font-size: 0.875rem;
// color: rgb(115, 115, 115);
// text-align: left;
// border-radius: 0.375rem;
// background-color: rgb(255, 255, 255) !important;

const popover = {
    styleOverrides: {
        root : {
            zIndex : 1300,
            boxShadow : "rgba(0, 0, 0, 0.1) 0rem 0.625rem 0.9375rem -0.1875rem, rgba(0, 0, 0, 0.05) 0rem 0.25rem 0.375rem -0.125rem",
            padding : "0.5rem",
            fontSize : "0.875rem",
            color : "rgb(115, 115, 115)",
            textAlign : "left",
            borderRedius : "0.375rem",
            backgroundColor : "rgb(255, 255, 255) !important"
        },
    },
};

export default popover;
