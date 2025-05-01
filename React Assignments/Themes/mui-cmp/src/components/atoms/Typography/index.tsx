
import React from "react";
import { Typography} from "@mui/material";
import { styled } from "@mui/material/styles";

type TextElementsProps = {
  text: string;

};

const StyledTextElements = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontFamily: theme.typography.fontFamily,
  marginTop: 80,
  marginLeft: 40,
}));

const TextElements: React.FC<TextElementsProps> = ({ text }) => (
    <StyledTextElements variant="h4">{text}</StyledTextElements>
);

export default TextElements;
