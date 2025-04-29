
import React from "react";
import SidebarButton from "../../atoms/Button";

type SidebarMenuProps = {
  selected: string;
  onSelect: (label: string) => void;
};

const SidebarMenu: React.FC<SidebarMenuProps> = ({ selected, onSelect }) => (
  <>
    <SidebarButton
      label="Home"
      selected={selected === "Home"}
      onClick={() => onSelect("Home")}
      icon={<img src="/home.svg" alt="Home Icon" style={{ width: 24, height: 24, objectFit: 'contain' }} />}
    />
    <SidebarButton
      label="Cash Acceleration"
      selected={selected === "Cash Acceleration"}
      onClick={() => onSelect("Cash Acceleration")}
      icon={<img src="/coin.svg" alt="Cash Acceleration Icon" style={{ width: 24, height: 24, objectFit: 'contain' }} />} 
    />
  </>
);

export default SidebarMenu;    
