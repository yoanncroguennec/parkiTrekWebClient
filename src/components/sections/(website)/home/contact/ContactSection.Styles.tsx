import { styled, Box, Stack } from '@mui/material';

export const ContactMainGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '0.82fr 1.18fr',
  alignItems: 'center',
  gap: theme.spacing(8),
  width: '100%',
  maxWidth: '1500px',
  marginInline: 'auto',
  padding: theme.spacing(15),

  [theme.breakpoints.down('lg')]: {
    gridTemplateColumns: '1fr',
    gap: theme.spacing(7),
  },

  [theme.breakpoints.down('sm')]: {
    gap: theme.spacing(5),
  },
}));

/* =====================================================
   LEFT COLUMN
===================================================== */

export const ContactLeftColumn = styled(Stack)(({ theme }) => ({
  position: 'relative',
  minWidth: 0,
  minHeight: '760px',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: theme.spacing(6),

  [theme.breakpoints.down('lg')]: {
    minHeight: 'auto',
    gap: theme.spacing(5),
  },
}));

/* =====================================================
   RIGHT COLUMN
===================================================== */

export const ContactRightColumn = styled(Box)({
  position: 'relative',
  minWidth: 0,
  paddingTop: '35px',
});

export const ContactMountainCard = styled(Box)({
  position: 'absolute',
  zIndex: 101,
  top: '-15px',
  right: '-25px',
  width: '145px',
  height: '180px',
  overflow: 'hidden',
  border: '7px solid #F3F0E8',
  borderRadius: '90px 90px 12px 12px',
  backgroundImage:
    "linear-gradient(0deg, rgba(15, 45, 27, 0.1), rgba(15, 45, 27, 0.1)), url('/assets/imgs/img1.jpg')",
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  boxShadow: '0 15px 35px rgba(35, 55, 42, 0.15)',
  pointerEvents: 'none',

  '@media (max-width: 1200px)': {
    right: '0',
    width: '110px',
    height: '140px',
  },

  '@media (max-width: 900px)': {
    display: 'none',
  },
});
