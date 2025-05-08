
import Typography from '../../atoms/Typography';
import {styled } from "@mui/material/styles";
import ImageField from '../../atoms/Image';
import {Data} from "../../../utils/constants";
import theme from '../../../theme/theme';

const StyledText = styled(Typography)({
    fontFamily:'Gilroy',
    fontWeight:600,
    fontSize:"16px",
    letterSpacing:"-0.5%",
    lineHeight:"19px",
    
});
const StyledImage = styled(ImageField)({
    width:"20px",
    height:"20px",
});

const StyledRefeshContainer = styled('div')({
    display:"flex",
    maxWidth:"132px",
    maxHeight:"29px",
    height:"29px",
    alignItems:"center",
    padding:"4px,12px",
    gap:theme.spacing(1),
});
const Refresher :React.FC = () => {
    return (
        <StyledRefeshContainer>
            <StyledImage src="/refresh-2.svg" alt="refresher-icon"/>
            <StyledText text={Data.synctext}/>
        </StyledRefeshContainer>
    )
}
export default Refresher;