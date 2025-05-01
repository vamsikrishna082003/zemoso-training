
import { createTheme } from '@mui/material/styles';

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
  },
  typography: {
    fontFamily: 'Gilroy, Arial, sans-serif',
    fontWeightBold: 600,
    fontSize: 14,
  },
});

export default theme;

