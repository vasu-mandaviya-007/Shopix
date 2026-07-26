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

// Material Dashboard 2 React Base Styles
import colors from "../../base/colors";
import typography from "../../base/typography";

// Material Dashboard 2 React Helper Functions
import pxToRem from "../../functions/pxToRem";

const { white, primary, text, info, secondary, warning, error } = colors;
const { size } = typography;

const contained = { 
  base: {
    // backgroundColor: white.main,
    minHeight: pxToRem(40),
    // color: text.main,
    color : white.main,
    padding: `${pxToRem(10)} ${pxToRem(24)}`, 

    "&:hover": {
      // backgroundColor: white.main, 
      opacity : 0.9
    },

    // "&:active, &:active:focus, &:active:hover": {
    //   opacity: 0.85,
    // },

    "& .material-icon, .material-icons-round, svg": {
      fontSize: `${pxToRem(16)} !important`,
    },
  },

  small: {
    minHeight: pxToRem(32),
    padding: `${pxToRem(6)} ${pxToRem(16)}`,
    fontSize: size.xs,

    "& .material-icon, .material-icons-round, svg": {
      fontSize: `${pxToRem(12)} !important`,
    },
  },

  large: {
    minHeight: pxToRem(47),
    padding: `${pxToRem(12)} ${pxToRem(28)}`,
    fontSize: size.sm,

    "& .material-icon, .material-icons-round, svg": {
      fontSize: `${pxToRem(22)} !important`,
    },
  },

  primary: {
    backgroundColor: primary.main,
    color : white.main,

    "&:hover": {
      backgroundColor: primary.focus,
    },

    // "&:focus:not(:hover)": {
    //   backgroundColor: info.focus,
    // },
  },

  secondary: {
    backgroundColor: secondary.main, 
    color : white.main,

    "&:hover": {
      backgroundColor: secondary.focus,
    },

    "&:focus:not(:hover)": {
      backgroundColor: secondary.focus,
    },
  },
  
  warning: {
    backgroundColor: warning.main, 
    color : white.main,

    "&:hover": {
      backgroundColor: warning.focus,
    },

    "&:focus:not(:hover)": {
      backgroundColor: warning.focus,
    },
  },
};

export default contained;
