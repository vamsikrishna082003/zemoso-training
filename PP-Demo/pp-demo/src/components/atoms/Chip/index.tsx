import React from 'react';
import {Chip as Muichip ,ChipProps} from "@mui/material";

interface IChip extends ChipProps {
    label : string;
}

const Chip : React.FC<IChip> =({ label ,...Props})=>{
    return <Muichip {...Props} label ={label}/>
}
export default Chip;