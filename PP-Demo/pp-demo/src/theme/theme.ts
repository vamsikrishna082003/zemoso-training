import {createTheme} from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
        blue:string;
        statusbackgroundColor:string;
        hoverbackground:string;
    }
  }
  interface PaletteOptions {
    custom?: {
        blue?:string;
        statusbackgroundColor?:string;
        hoverbackground?:string;
    }
 }
}

const theme=createTheme({
    palette:{
        background:{
            default:"#F7F8FA",
            paper:"#FFFFFF",
        },
        primary:{
            main:"#F7F8FA",
        },
        text:{
            primary:"#2C2C2E",
            secondary:"#696A6E",
        },
        custom: {
            blue: "#224DFF",
            statusbackgroundColor:"#F2F4FC",
            hoverbackground:"#B2BEB5",
          },
    },
  typography:{
    fontFamily:"Inter",
    h6: {
      fontSize: "18px",
      fontWeight: 50,
      lineHeight: "26px",
    },
  },
  spacing:"8px",
});
export default theme;