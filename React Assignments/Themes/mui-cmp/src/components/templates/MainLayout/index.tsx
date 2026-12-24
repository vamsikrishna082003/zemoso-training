
import React from "react";
import { Box } from "@mui/material";
import { styled, Theme } from "@mui/material/styles";
import Sidebar from "../../organisms/Sidebar";

type MainLayoutProps = {
  children: React.ReactNode;
  selected: string;
  onSelect: (label: string) => void;
};

const LayoutContainer = styled(Box)({
  display: "flex",
  height: "100vh",
  width: "100vw",
  margin: 0,
  padding: 0,
  overflow: "hidden",
});

const ContentContainer = styled(Box)(({theme}:{theme: Theme})=>({
  flexGrow: 1,
  backgroundColor: theme.palette.background.default,
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  height: "100vh",
  width: "100%",
}));

const MainLayout: React.FC<MainLayoutProps> = ({ children, selected, onSelect }) => (
  <LayoutContainer>
    <Sidebar selected={selected} onChange={onSelect} />
    <ContentContainer>
      {children}
    </ContentContainer>
  </LayoutContainer>
);

export default MainLayout;

 