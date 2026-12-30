import { Stack, styled } from '@mui/material';

export const TrekContainer = styled(Stack)(({ theme }) => ({
  // alignItems: "center",
  // background: "blue",
  gap: '50px',
  margin: '15px 25px',
  // width: "100%",
  [theme.breakpoints.up('md')]: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
}));
