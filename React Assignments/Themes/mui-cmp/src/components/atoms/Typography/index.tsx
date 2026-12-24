
import React from "react";
import { Typography} from "@mui/material";
import { styled,Theme } from "@mui/material/styles";

type TextElementsProps = {
  text: string;

};

const StyledTextElements = styled(Typography)(({ theme }:{theme:Theme}) => ({
  color: theme.palette.text.primary,
  fontFamily: theme.typography.fontFamily,
  marginTop: theme.spacing(10),
  marginLeft: theme.spacing(5),
}));

const TextElements: React.FC<TextElementsProps> = ({ text }) => (
    <StyledTextElements variant="h4">{text}</StyledTextElements>
);

export default TextElements;
