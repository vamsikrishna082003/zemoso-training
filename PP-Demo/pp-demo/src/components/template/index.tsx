import React from 'react';
import theme from '../../theme/theme';
import {styled,Box} from "@mui/material";

interface MainLayoutProps {
    children:React.ReactNode;
}

const PageWrapper = styled(Box)({
   display:"flex",
   flexDirection:"column",
   maxWidth: theme.spacing(132),
   maxHeight: "646px", 
});

const MainLayout:React.FC<MainLayoutProps>=({children}) => {
    return (
        <PageWrapper>
            {children}
        </PageWrapper>

    );
};
export default MainLayout;
