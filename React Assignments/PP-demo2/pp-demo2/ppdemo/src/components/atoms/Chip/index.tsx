import React from 'react'
import {Chip as MuiChip , type ChipProps} from "@mui/material"

interface IChip extends ChipProps{
    label:string;
}

const Chip:React.FC<IChip> = ({label,...props}) => {
  return (
    <MuiChip {...props} label={label}/>
  )
}

export default Chip;