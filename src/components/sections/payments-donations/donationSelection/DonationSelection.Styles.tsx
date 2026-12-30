'use client';

import { Stack, styled } from '@mui/material';
import type { StackProps } from '@mui/material';

const imgBG_container =
  '/assets/imgs/payments-donations/donationSelection/bg_donationSelection.png';

export const DonationSelectionContainer = styled(Stack)<StackProps>(
  ({ theme }) => ({
    width: '100%',
    minHeight: '100vh',
    padding: '150px 50px 450px 50px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',

    backgroundImage: `url("${imgBG_container}")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',

    [theme.breakpoints.up('md')]: {
      flexDirection: 'row',
    },
  }),
);

export const PanelLeftContainer = styled(Stack)<StackProps>(({ theme }) => ({
  alignItems: 'center',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: theme.spacing(3),
  width: '100%',
  minWidth: 0,
  height: '100%',
  textAlign: 'center',
  [theme.breakpoints.up('md')]: {
    alignItems: 'flex-start',
    gap: theme.spacing(1),
    textAlign: 'left',
  },
}));
