
import React from "react";
import { Typography} from "@mui/material";
import { styled } from "@mui/material/styles";

type TextElementsProps = {
  text: string;

};

const StyledTextElements = styled(Typography)({
  color: "white",
  fontFamily:"Gilroy",
  marginTop: "80px",  
  marginLeft: "40px", 
});

const TextElements: React.FC<TextElementsProps> = ({ text }) => (
    <StyledTextElements variant="h4">{text}</StyledTextElements>
    //<Typography variant="h4" color="white" marginTop={10} marginLeft={5}>{text}</Typography>

);

export default TextElements;
