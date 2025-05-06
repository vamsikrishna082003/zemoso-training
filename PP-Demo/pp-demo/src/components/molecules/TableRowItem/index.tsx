
import {TableRow} from "@mui/material";
import CellField from "../../atoms/TableCell";
import {styled} from "@mui/material/styles";
import theme from "../../../theme/theme";
import { Data } from "../../../utils/data";

interface TableRowItemProps<T> {
    row:T;
}
   
const StyledCellField = styled (CellField) ({
    color:theme.palette.text.primary,
});

const NameCellField = styled(CellField)({
    color: theme.palette.custom.blue,
    
});
const StatusCellField = styled(CellField)({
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
        if (key === Data.NameMeta) {
          return <NameCellField key={id}>{value}</NameCellField>;
        } else if (key === Data.StatusMeta) {
          return (
            <StyledCellField key={id}>
              <StatusCellField>{value}</StatusCellField>
            </StyledCellField>
          );
        } else {
          return <StyledCellField key={id}>{value}</StyledCellField>;
        }
      })}
    </HoverableRow>
    );
};
export default TableRowItem;