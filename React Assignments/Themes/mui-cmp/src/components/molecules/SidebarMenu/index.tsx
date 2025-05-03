
import React from "react";
import SidebarButton from "../../atoms/Button";
import {Data} from "../../../utils/data";
import { styled } from "@mui/material/styles";

type SidebarMenuProps = {
  selected: string;
  onSelect: (label: string) => void;
};
const IconImage = styled("img")({
  width: 16,
  height: 24,
  objectFit: "contain",
});
const SidebarMenu: React.FC<SidebarMenuProps> = ({ selected, onSelect }) => (
  <>
    <SidebarButton
      label={Data.homebutton}
      selected={selected === Data.homebutton}
      onClick={() => onSelect(Data.homebutton)}
      icon={<IconImage src="/home.svg" alt="Home Icon"  />}
    />
    <SidebarButton
      label={Data.cashbutton}
      selected={selected === Data.cashbutton}
      onClick={() => onSelect(Data.cashbutton)}
      icon={<IconImage src="/coin.svg" alt="Cash Acceleration Icon"  />} 
    />
  </>
);

export default SidebarMenu;    
