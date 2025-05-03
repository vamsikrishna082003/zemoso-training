import "./App.css";

import MainLayout from "./components/templates/MainLayout";
import HomePage from "./pages/home";
import CashAccelerationPage from "./pages/cashAcceleration";
import { Data } from "./utils/data";
import React, { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./themes/themes";

const App: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState<string>(Data.homebutton);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainLayout selected={selectedPage} onSelect={setSelectedPage}>
        {selectedPage === Data.homebutton && <HomePage />}
        {selectedPage === Data.cashbutton && <CashAccelerationPage />}
      </MainLayout>
    </ThemeProvider>
  );
};

export default App;  



