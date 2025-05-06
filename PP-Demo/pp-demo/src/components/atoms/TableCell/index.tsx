import React from "react";
import {TableCell ,TableCellProps} from "@mui/material";

interface  ITableCellProps extends TableCellProps  {
    children:React.ReactNode;
}

const CellField:React.FC<ITableCellProps> = ({children,...Props}) =>{
    return (
    <TableCell {...Props}>{children}</TableCell>
    );    
};
export default CellField;