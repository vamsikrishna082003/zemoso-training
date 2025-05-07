
import {TableRow,TableCell} from "@mui/material";
import {styled} from "@mui/material/styles";
import theme from "../../../theme/theme";
import { TYPO_DATA } from "../../../utils/constants";
import Chip from "../../atoms/Chip";

interface TableRowItemProps<T> {
    row:T;
}
   
const StyledCellField = styled (TableCell) ({
    color:theme.palette.text.primary,
});

const NameCellField = styled(TableCell)({
    color: theme.palette.custom.blue,
    
});
const StatusCellField = styled(Chip)({
    backgroundColor: theme.palette.custom.statusbackgroundColor,      
    color: theme.palette.custom.blue,                
    borderRadius: "4px",           
    padding: "4px 12px",
    fontWeight: 500,   
  });

  const HoverableRow = styled(TableRow)({
    "&:hover": {
      backgroundColor: theme.palette.custom.hoverbackground,        
    },
  });

const TableRowItem =<T extends Record<string,string>>({row}:TableRowItemProps<T>)=>{
    return (
    <HoverableRow>
      {Object.entries(row).map(([key, value], id) => {
        
        if (key === TYPO_DATA.NameMeta) {
          return <NameCellField key={id}>{value}</NameCellField>;
        } 
        else if (key === TYPO_DATA.StatusMeta) {
          return (
            <StyledCellField key={id}>
              <StatusCellField label={value} />
            </StyledCellField>
          );
        } 
        else {
          return <StyledCellField key={id}>{value}</StyledCellField>;
        }
      })}
    </HoverableRow>
    );
};
export default TableRowItem;