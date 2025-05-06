import React from "react";
import TextElements from "../../atoms/Typography";
import TableData from "../../molecules/TableData";
import { Data } from "../../../utils/data";
import {styled} from "@mui/material/styles";
import theme from "../../../theme/theme";


const StyledTextElements = styled(TextElements)({
  fontFamily:theme.typography.fontFamily,
  backgroundColor:theme.palette.background.paper,
  display:"flex",
  alignItems:"center", 
   fontWeight:500,
   fontSize :theme.spacing(2),
   letterSpacing:"0%",
   width:theme.spacing(132),
   height:theme.spacing(3),
   padding:theme.spacing(2.5),            

});

const DTable: React.FC = () => {
  return (
    <>
      <StyledTextElements text={Data.Headingdata} />    
      <TableData />
    </>
  );
};

export default DTable;
