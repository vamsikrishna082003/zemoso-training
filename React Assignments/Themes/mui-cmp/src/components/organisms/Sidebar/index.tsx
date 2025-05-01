
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Logo from "../../atoms/Heading";
import SidebarMenu from "../../molecules/SidebarMenu";
import { Data } from "../../../utils/data";

type SidebarProps = {
  selected: string;
  onChange: (selected: string) => void;
};

const SidebarContainer = styled(Box)(({ theme }) => ({
  width: 300,
  background: theme.palette.background.paper,
  color: theme.palette.text.primary,
  padding: 16,
  height: "100vh",
  display: "flex",
  flexDirection: "column",
}));

const BottomContainer = styled(Box)({
  marginTop: "auto",
  padding: "16px",
});

const WatchHowToBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  padding: "8px",
  cursor: "pointer",
  color: "#A5A5A6",
  marginBottom: "20px",
});

const FlashIcon = styled("img")({
   width: "24px",
   height: "24px",
  objectFit: "contain",
  marginRight: "8px",
  
});

const Sidebar: React.FC<SidebarProps> = ({ onChange }) => {
  const [selected, setSelected] = useState(Data.homebutton);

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
          <Typography variant="body1" sx={{  fontFamily:"Gilroy, Arial, sans-serif"}}>{Data.watch}</Typography>
        </WatchHowToBox>
      </BottomContainer>
    </SidebarContainer>
  );
};

export default Sidebar;  
