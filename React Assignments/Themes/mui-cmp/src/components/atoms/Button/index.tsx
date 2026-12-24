
import React from "react";
import { Button } from "@mui/material";
import { styled,Theme} from "@mui/material/styles";

type SidebarButtonProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode; 
};

const StyledSidebarButton = styled(Button)<{ selected: boolean }>(({ theme, selected }: { theme: Theme; selected: boolean }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.fontSize,
  width: "100%",
  justifyContent: "flex-start",
  paddingLeft: theme.spacing(2),
  marginBottom: theme.spacing(1),
  backgroundColor: selected ? theme.palette.primary.main : theme.palette.background.paper,
  color: selected ? theme.palette.secondary.main : theme.palette.text.secondary,
  textTransform:"none",
  border: "0px solid transparent",

  '&:hover': {
    backgroundColor: selected ? theme.palette.primary.main : theme.palette.custom.hover,
  },
  '&:focus, &:active': {
    color: theme.palette.secondary.main,
    outline: 'none',
  },
}));

const SidebarButton: React.FC<SidebarButtonProps> = ({ label, selected, onClick, icon }) => (
  <StyledSidebarButton selected={selected} onClick={onClick} startIcon={icon}>
    {label}
  </StyledSidebarButton>
);

export default SidebarButton;

