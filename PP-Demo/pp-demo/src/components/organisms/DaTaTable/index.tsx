import React from "react";
import Typography from "../../atoms/Typography";
import { TYPO_DATA } from "../../../utils/constants";
import {styled} from "@mui/material/styles";
import theme from "../../../theme/theme";
import {Table,TableCell,TableHead,TableRow,TableBody} from "@mui/material";
import {TABLE_META,CANDIDATE_DATA} from "../../../utils/constants"
import TableRowItem from "../../molecules/TableRowItem";

const StyledTextElements = styled(Typography)({
  fontFamily:theme.typography.fontFamily,
  backgroundColor:theme.palette.background.paper,
  display:"flex",
  alignItems:"center", 
  letterSpacing:"0%",
  width:theme.spacing(132),
  height:theme.spacing(3),
  padding:theme.spacing(2.5),            

});const StyledCellField = styled (TableCell)({
  backgroundColor:theme.palette.background.default,
  color:theme.palette.text.secondary,
});

const CandidateData: React.FC = () => {
  return (
    <>
      <StyledTextElements variant ="h6" text={TYPO_DATA.Headingdata} />    
      <Table>
        <TableHead>
          <TableRow>
            {TABLE_META.map((head,id)=> (
              <StyledCellField key={id}>{head}</StyledCellField>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {CANDIDATE_DATA.map((row,index)=>(
            <TableRowItem key={index}row={row}/>
          ))}
        </TableBody>

      </Table>
   
    </>
  );
};

export default CandidateData;
