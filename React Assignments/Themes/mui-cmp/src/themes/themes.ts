
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    custom: {
      hover: string;
      gray: string;
    };
  }

  interface PaletteOptions {
    custom?: {
      hover?: string;
      gray?: string;
    };
  }
}
const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#19181C',
      paper: '#201F24',
    },
    primary: {
      main: '#2D2D30',
    },
    secondary: {
      main: '#E8E7F0',
    },
    text: {
      primary: '#E8E7F0',
      secondary: '#bbb',
    },
    custom: {
      hover: '#2c2c2f',
      gray: '#A5A5A6', 
    },
  },
  typography: {
    fontFamily: 'Gilroy, Arial, sans-serif',
    fontWeightBold: 600,
    fontSize: 14,
  },
});

export default theme;

