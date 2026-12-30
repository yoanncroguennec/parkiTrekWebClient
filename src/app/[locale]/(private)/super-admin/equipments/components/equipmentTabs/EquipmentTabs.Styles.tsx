'use client';

import { styled } from '@mui/material/styles';
import { Box, Typography, Tab, Tabs } from '@mui/material';

export const EquipmentTabsContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    alignItems: 'center',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    // background: "red",
  },
}));

export const Eyebrow = styled(Typography)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  fontSize: '14px',
  fontWeight: 'bold',
  letterSpacing: 3,
  color: '#A8C88A',
  textTransform: 'uppercase',
  marginBottom: 28,

  '&::before': {
    content: '""',
    width: 30,
    height: 1,
    background: '#A8C88A',
  },
  [theme.breakpoints.up('md')]: {
    fontSize: '18px',
    fontWeight: 800,
  },
}));

export const EquipmentTabsStyles = styled(Tabs)(({ theme }) => ({
  width: '100%',

  '& .MuiTabs-flexContainer': {
    justifyContent: 'center',
    gap: 12,
  },

  '& .MuiTabs-indicator': {
    display: 'none',
  },

  [theme.breakpoints.up('md')]: {
    width: '100%',
  },
}));

export const EquipmentTab = styled(Tab)(({ theme }) => ({
  flex: '1 1 0',
  maxWidth: 'none',
  minHeight: 0,
  minWidth: 0,
  alignItems: 'flex-start',
  textAlign: 'left',
  textTransform: 'none',
  padding: '17px 12px',
  border: '1px solid rgba(255,255,255,.12)',
  borderRadius: 0,

  '&:first-of-type': {
    borderTopLeftRadius: 40,
  },

  '&:last-of-type': {
    borderTopRightRadius: 40,
  },

  color: 'rgba(255,255,255,.55)',
  backgroundColor: '#191F1B',
  transition: 'all .35s ease',

  '&.Mui-selected': {
    color: '#F4F2EA',
    backgroundColor: '#263328',
    borderColor: '#A8C88A',
  },

  '&:hover': {
    borderColor: '#A8C88A',
    backgroundColor: '#202922',
  },

  '& .MuiBox-root': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 7,
    width: '100%',
  },

  '& .tab-index': {
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 2,
    color: '#A8C88A',
  },

  '& .tab-title': {
    fontSize: 15,
    fontWeight: 850,
    letterSpacing: '-.7px',
    color: '#F4F2EA',
  },

  '& .tab-description': {
    fontSize: 9,
    color: 'rgba(255,255,255,.5)',
  },

  [theme.breakpoints.up('md')]: {
    flex: '0 0 280px',
    width: 280,
    maxWidth: 280,
    padding: '22px 24px',

    '& .tab-title': {
      fontSize: 20,
    },

    '& .tab-description': {
      fontSize: 11,
    },
  },
}));
