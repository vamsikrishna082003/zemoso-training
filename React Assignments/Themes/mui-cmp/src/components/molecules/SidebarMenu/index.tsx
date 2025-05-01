
import React from "react";
import SidebarButton from "../../atoms/Button";
import {Data} from "../../../utils/data";

type SidebarMenuProps = {
  selected: string;
  onSelect: (label: string) => void;
};

const SidebarMenu: React.FC<SidebarMenuProps> = ({ selected, onSelect }) => (
  <>
    <SidebarButton
      label={Data.homebutton}
      selected={selected === Data.homebutton}
      onClick={() => onSelect(Data.homebutton)}
      icon={<img src="/home.svg" alt="Home Icon" style={{ width: 16, height: 24, objectFit: 'contain' }} />}
    />
    <SidebarButton
      label={Data.cashbutton}
      selected={selected === Data.cashbutton}
      onClick={() => onSelect(Data.cashbutton)}
      icon={<img src="/coin.svg" alt="Cash Acceleration Icon" style={{ width: 16, height: 24, objectFit: 'contain' }} />} 
    />
  </>
);

export default SidebarMenu;    
