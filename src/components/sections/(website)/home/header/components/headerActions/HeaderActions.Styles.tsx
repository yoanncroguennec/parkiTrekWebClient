import { Box, styled } from '@mui/material';

export const Buttons = styled(Box)(({ theme }) => ({
  display: 'flex',

  flexWrap: 'wrap',

  gap: 12,

  marginTop: 10,

  width: '100%',

  flexDirection: 'column',

  alignItems: 'center',

  willChange: 'transform, opacity',

  [theme.breakpoints.up('md')]: {
    width: 'auto',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'flex-start',

    marginTop: 12,

    gap: 12,
  },
}));
