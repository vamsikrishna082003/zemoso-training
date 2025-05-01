import React from "react";
import { Typography, Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Data } from "../../../utils/data";

const StyledLogoContainer = styled(Box)({
  padding: 2,
  marginBottom: "12px",
  display: "flex",
  alignItems: "center",
  gap: "8px", 
});

const StyledImage = styled("img")({
  width: "32px",
  height: "32px",
});

const StyledTitle = styled(Typography)({
  fontWeight: "bold",
  fontSize:"600",
  fontFamily: "Gilroy, Arial, sans-serif",
  color: "white",
});

const Logo: React.FC = () => (
  <StyledLogoContainer>
    <StyledImage src="/Seeder-logo.png" alt="Seeder Logo" />
    <StyledTitle variant="h5">{Data.seeder}</StyledTitle>
  </StyledLogoContainer>
);

export default Logo;
