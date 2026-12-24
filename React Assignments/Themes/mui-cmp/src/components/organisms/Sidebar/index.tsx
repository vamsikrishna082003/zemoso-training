
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { styled ,Theme} from "@mui/material/styles";
import Logo from "../../atoms/Heading";
import SidebarMenu from "../../molecules/SidebarMenu";
import { Data } from "../../../utils/data";

type SidebarProps = {
  selected: string;
  onChange: (selected: string) => void;
};

const SidebarContainer = styled(Box)(({ theme }:{theme:Theme}) => ({
  width: 300,
  background: theme.palette.background.paper,
  color: theme.palette.text.primary,
  padding: theme.spacing(2),
  height: "100vh",
  display: "flex",
  flexDirection: "column",
}));

const BottomContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  marginTop: "auto",
  padding: theme.spacing(2),
}));

const WatchHowToBox = styled(Box)(({ theme }:{theme:Theme}) =>({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(1),
  cursor: "pointer",
  color: theme.palette.custom.gray,
  marginBottom: theme.spacing(2.5),
}));

const FlashIcon = styled("img")(({ theme }: { theme: Theme }) =>({
   width: "24px",
   height: "24px",
  objectFit: "contain",
  marginRight: theme.spacing(1),
  
}));
const StyledTypography = styled(Typography)(({ theme }: { theme: Theme }) => ({
  fontFamily: theme.typography.fontFamily,
}));

const Sidebar: React.FC<SidebarProps> = ({ onChange }) => {
  const [selected, setSelected] = useState<string>(Data.homebutton);

  const handleSelect = (label: string) => {
    setSelected(label);
    onChange(label);
  };

  return (
    <SidebarContainer>
      <Logo />
      <SidebarMenu selected={selected} onSelect={handleSelect} />

      <BottomContainer>
        <WatchHowToBox>
          <FlashIcon src="/flash.svg" alt="Flash Icon"/>
          <StyledTypography variant="body1">{Data.watch}</StyledTypography>
        </WatchHowToBox>
      </BottomContainer>
    </SidebarContainer>
  );
};

export default Sidebar;  
