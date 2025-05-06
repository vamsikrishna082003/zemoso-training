
    import React from "react";
    import { Table, TableBody, } from "@mui/material";
    import TableHeader from "../TableHeader";
    import TableRowItem from "../TableRowItem";
    import { CandidateData, TableMeta } from "../../../utils/data";

    
    const TableData: React.FC = () => {
      return (
        <Table>
          <TableHeader headers={TableMeta} />
          <TableBody>
            {CandidateData.map((row, index) => (
              <TableRowItem key={index} row={row} />
            ))}
          </TableBody>
        </Table>
      );
    };
    
    export default TableData;