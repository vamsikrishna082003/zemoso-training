import "./App.css"
import MainLayout from "./components/templates/MainLayout";
import HomePage from "./pages/home";
import CashAccelerationPage from "./pages/cashAcceleration";
import {Data} from "../src/utils/data"
import React,{useState} from "react";

const App: React.FC = () => {
  const [selectedPage, setSelectedPage] = useState<string>(Data.homebutton);

  return (

    <MainLayout selected={selectedPage} onSelect={setSelectedPage}>
      {selectedPage === Data.homebutton && <HomePage />}
      {selectedPage === Data.cashbutton && <CashAccelerationPage />}
    </MainLayout>

  );
};

export default App;

