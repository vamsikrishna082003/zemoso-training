

import React from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";

type SidebarButtonProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode; 
};

const StyledSidebarButton = styled(Button)<{ selected: boolean }>(({ selected }) => ({
  fontFamily:"Gilroy",
  size:"14px",
  weight:"600",
  width: "100%",
  justifyContent: "flex-start", 
  paddingLeft: "16px",
  marginBottom: "8px",
  backgroundColor: selected ? "#2D2D30" : "#201F24",
  color: selected ? "#E8E7F0" : "#bbb",
  textTransform: "none",
  border: "0px solid transparent", 

  '&:hover': {
    backgroundColor: selected ? "#2D2D30" : "#2c2c2f",
    color: selected ? "#E8E7F0" : "#bbb",
  },
  '&:focus': {
    color: '#E8E7F0', 
    outline: 'none', 
  },
  '&:active': {
    color: '#E8E7F0', 
  }, 

}));

const SidebarButton: React.FC<SidebarButtonProps> = ({ label, selected, onClick, icon }) => (
  <StyledSidebarButton selected={selected} onClick={onClick} startIcon={icon}>
    {label}
  </StyledSidebarButton>
);

export default SidebarButton;

