import React, { useState } from 'react'
import TableRowItem from '../../molecule/TableRowItem'
import { TABLE_DATA, TYPO_DATA } from '../../../utils/constants'
import { Table, TableBody, TextField } from '@mui/material'

const TransactionTable:React.FC= () => {
    const[search,setSearch]=useState<string>("");

 const filtered= TABLE_DATA.filter(item=> item.coinname.toLowerCase().includes(search.toLowerCase()) || item.from.toLowerCase().includes(search.toLowerCase())) 

  return (
    <>
    <TextField placeholder={TYPO_DATA.placeholder}  value={search} 
    onChange={(e)=>setSearch(e.target.value)}   
    />
   <Table>
    <TableBody>
        {filtered.map((item,id)=>(
            <TableRowItem key={id} {...item}/>
        ))}
    </TableBody>
   </Table>
   </>
  );
}

export default TransactionTable;