
import { ThemeProvider } from '@emotion/react'
import theme from "../src/theme/theme"
import CandidateInformation from './pages'
import "./App.css"

function App() {
  return (
    <>
    <ThemeProvider theme={theme}>
        <CandidateInformation/>
      </ThemeProvider>
    </>
  );
};

export default App;
