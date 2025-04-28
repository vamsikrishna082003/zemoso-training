

import React from "react";
import { Typography, Box } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledLogoContainer = styled(Box)({
  
  padding: 2,
  marginBottom: "12px",
  display: "flex",
  alignItems: "center",
  gap: "8px", 
});

const Logo: React.FC = () => (
  <StyledLogoContainer>
    <img
      src="/Seeder-logo.png"
      alt="Seeder Logo"
      style={{ width: "32px", height: "32px" }}
    />

    <Typography variant="h5" sx={{ fontWeight: "bold",fontFamily:"Gilroy", color: "white" }}>
      Seeder
    </Typography>
  </StyledLogoContainer>
);

export default Logo;
