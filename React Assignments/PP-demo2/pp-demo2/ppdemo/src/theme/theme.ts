import {createTheme} from "@mui/material"

const theme=createTheme ({
    palette:{
    background:{
       default:"#F3F3F7",
       paper:"",
    },
    primary:{
       main:"#FAFCFF",
    },
    secondary:{
        main:"#7D7D89",
    },
    text:{
        primary:"#343446",
        secondary:"#000000",
    },
  },
  typography:{
    fontFamily:"Graphik, Arial, sans-serif",
    fontWeightBold:500,
    fontSize:14,
  },
  spacing:8,
})
export default theme;