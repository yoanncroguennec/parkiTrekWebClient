'use client';

import { styled, Box, Container, Paper } from '@mui/material';

export const PageContainer = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  background: 'linear-gradient(135deg, #071426 0%, #102b46 55%, #0c3b55 100%)',

  padding: '150px 0',
});

export const AuthContainer = styled(Container)({
  width: '100%',
});

export const AuthCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 16,
  backgroundColor: '#fff',
  boxShadow: '0 25px 80px rgba(0,0,0,0.25)',

  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
  },
}));
