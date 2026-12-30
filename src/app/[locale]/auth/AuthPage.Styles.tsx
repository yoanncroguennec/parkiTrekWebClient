import { Divider, Paper, styled, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export const AuthFormPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  alignItems: 'center',
  justifyContent: 'center',
  display: 'flex',
  flexDirection: 'column',

  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(5),
  },
}));

export const AuthFormDivider = styled(Divider)({
  margin: '20px 0',
});

export const AuthFormFooter = styled(Typography)<TypographyProps>({
  textAlign: 'center',
  color: '#737B94',
});

// LIENS
export const AuthFormFooterClick = styled(Typography)<TypographyProps>({
  color: '#5146E5',
  fontWeight: 800,
  textDecoration: 'none',

  '&:hover': {
    textDecoration: 'underline',
  },
});
