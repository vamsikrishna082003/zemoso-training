
import React from 'react';
import { Box, Table, TableCell, TableRow, Paper, Typography } from '@mui/material';
import type { DATA_TYPE } from '../../../utils/constants';
import Chip from '../../atoms/Chip';
import ImageField from '../../atoms/Image';
import { styled } from '@mui/material/styles';
import theme from '../../../theme/theme';

const StyledTableBox = styled('div') ({
  maxWidth: 800,
});

const StyledDateIconBox = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const StyledCoinInfoBox = styled('div') ({
  display: 'flex',
  flexDirection: 'column',
});

const StyledFromChipBox = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const StyledText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontWeight:600,
}));


const TableRowItem: React.FC<DATA_TYPE> = ({ date, coinname, from, statu, amount1, amount2,icon,alt }) => {
  return (
    <StyledTableBox>
      <Table component={Paper}>
        <TableRow>
          <Box display="flex">
          <TableCell>
            <StyledDateIconBox>
              <StyledText variant="body2" >{date}</StyledText>
              <ImageField src={icon} alt={alt} />
            </StyledDateIconBox>
          </TableCell>
         
          <TableCell>
            <StyledCoinInfoBox>
              <Typography variant="subtitle2" fontWeight={600}>{coinname}</Typography>

              <StyledFromChipBox>
                <Typography variant="body2" >From {from}</Typography>
                <Chip label={statu} size="small"
                  sx={{
                    backgroundColor: theme.palette.background.default,
                    color: '#555',                   
                  }}
                />
              </StyledFromChipBox>
            </StyledCoinInfoBox>           
          </TableCell>
          </Box>
          <TableCell align="right">
            <StyledText >{amount1} </StyledText>
            <Typography variant="body2" >{amount2}</Typography>
          </TableCell>

        </TableRow>
      </Table>
    </StyledTableBox>
  );
};

export default TableRowItem;


