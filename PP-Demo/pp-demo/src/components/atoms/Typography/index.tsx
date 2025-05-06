import React from "react";
import {Typography,TypographyProps} from "@mui/material";

interface ITypography extends TypographyProps  {
    text:string,
};

const TextElements :React.FC<ITypography> = ({text}) => {
    return (
    <Typography variant="h6">
        {text}
    </Typography>
    );
};
export default TextElements;