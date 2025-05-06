import React from "react";
import {TableHead,TableRow} from "@mui/material"
import CellField from "../../atoms/TableCell";
import {styled} from "@mui/material/styles";
import theme from "../../../theme/theme";
interface TableHeaderProps  {
    headers:string[];
}

const StyledCellField = styled (CellField)({
    backgroundColor:theme.palette.background.default,
    color:theme.palette.text.secondary,
});

const TableHeader : React.FC<TableHeaderProps>=({headers})=> {
    return (
        <TableHead>
            <TableRow>
                {headers.map((head,id)=>(
                    <StyledCellField key={id}>{head}</StyledCellField>
                ))}
            </TableRow>
        </TableHead>
    )
}
export default TableHeader;