import React from 'react'
import {Typography as MuiTypography} from "@mui/material"
import type {TypographyProps} from "@mui/material"

const Typography:React.FC<TypographyProps> = ({children,...props}) => {
  return (
     <MuiTypography {...props}>{children}</MuiTypography>
  )
}

export default Typography;