import TransactionTable from "./components/organism/TransactionTable"
import {ThemeProvider} from "@mui/material"
import theme from "./theme/theme"

function App() {
  return (
    <>
     <ThemeProvider theme={theme}>
      <TransactionTable />
    </ThemeProvider> 
    </>
  )
}

export default App
