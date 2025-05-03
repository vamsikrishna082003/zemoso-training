import React from "react";
import { Typography, Box } from "@mui/material";
import { styled,Theme} from "@mui/material/styles";
import { Data } from "../../../utils/data";

const StyledLogoContainer = styled(Box)(
  ({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(0.5),
  marginBottom:theme.spacing(1.5),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1), 
})
)
const StyledImage = styled("img")({
  width: "32px",
  height: "32px",
});

const StyledTitle = styled(Typography)(
 ({theme}:{theme:Theme})=>({
  fontWeight: "bold",
  fontSize:"600",
  fontFamily: theme.typography.fontFamily,
  color: theme.palette.text.primary,
})
)
const Logo: React.FC = () => (
  <StyledLogoContainer>
    <StyledImage src="/Seeder-logo.png" alt="Seeder Logo" />
    <StyledTitle variant="h5">{Data.seeder}</StyledTitle>
  </StyledLogoContainer>
);

export default Logo;
