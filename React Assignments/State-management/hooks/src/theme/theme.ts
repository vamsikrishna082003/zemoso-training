import {createTheme} from "@mui/material";
const theme=createTheme({
    palette:{
        mode:'dark',
        background:{
            default:'#19181C',
            paper:'#201F24',
        },
        primary:{
            main:'#2D2D30',
        },
        secondary: {
            main:'#E8E7F0',
        },
        text: {
            primary:'#E8E7F0',
            secondary:'#A5A5A6',
        },
    },
    typography: {
        fontFamily:'Gilroy,Arial,sans-serif',
        fontWeightBold:600,
        fontSize:14,
    },
    spacing: 8,

});
export default theme;