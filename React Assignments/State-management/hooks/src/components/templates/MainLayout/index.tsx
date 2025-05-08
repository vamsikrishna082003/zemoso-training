import React from 'react';
import { Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';

interface MainLayoutProps {
  children: React.ReactNode;
}

const PageWrapper = styled(Box)({
  height: 300,
  padding: 16,
});


const ContentWrapper = styled(Container)({
  borderRadius:"12px",
  padding: 2,
});

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <PageWrapper>
      <ContentWrapper >
        {children}
      </ContentWrapper>
    </PageWrapper>
  );
};

export default MainLayout;
