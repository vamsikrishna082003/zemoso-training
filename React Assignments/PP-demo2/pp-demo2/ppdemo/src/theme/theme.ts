import {createTheme} from "@mui/material"

declare module '@mui/material/styles'{
  interface Palette{
    custom:{
      chipcolor:string;
    };
  }
  interface PaletteOptions{
    custom?:{
      chipcolor?:string;
    };
  }
}
const theme=createTheme ({
    palette:{
    background:{
       default:"#F3F3F7",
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
    custom:{
       chipcolor:"'#555'",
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