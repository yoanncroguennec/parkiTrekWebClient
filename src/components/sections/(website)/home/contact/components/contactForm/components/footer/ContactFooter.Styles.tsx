import { styled, Box } from '@mui/material';

/* =====================================================
   COLORS
===================================================== */

const COLORS = {
  background: '#F3F0E8',
  paper: '#FAF9F4',
  white: '#FFFFFF',
  green: '#72C889',
  greenDark: '#285C40',
  greenDeep: '#173D2B',
  text: '#202822',
  textSecondary: '#656C65',
  border: 'rgba(40, 70, 48, 0.12)',
  shadow: 'rgba(35, 55, 42, 0.13)',
};

export const ContactFeaturesGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  marginTop: theme.spacing(4),
  paddingTop: theme.spacing(3),
  borderTop: `1px solid ${COLORS.border}`,

  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
    gap: theme.spacing(2),
  },
}));
