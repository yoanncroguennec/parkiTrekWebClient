import { styled, Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';

export const FAQCategoryTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    marginTop: 0,
    marginBottom: theme.spacing(2),
    fontSize: '3rem',
    fontWeight: 700,
    lineHeight: 0.9,
    letterSpacing: '-0.07em',
    color: '#111',
    [theme.breakpoints.up('sm')]: {
      fontSize: '4rem',
    },
    [theme.breakpoints.up('md')]: {
      fontSize: '4.5rem',
      marginBottom: theme.spacing(2.5),
    },
    [theme.breakpoints.up('lg')]: {
      fontSize: '5.2rem',
    },
  }),
);

export const FAQCategoryDescription = styled(Typography)(({ theme }) => ({
  maxWidth: 670,
  marginBottom: theme.spacing(3),
  fontSize: '0.95rem',
  lineHeight: 1.65,
  letterSpacing: '-0.01em',
  color: 'rgba(0,0,0,0.52)',
  [theme.breakpoints.up('md')]: {
    marginBottom: theme.spacing(3.5),
    fontSize: '1.05rem',
  },
}));

export const FAQCategoryProjectButton = styled('button')(({ theme }) => ({
  alignSelf: 'flex-start',
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1.2),
  marginBottom: theme.spacing(5),
  padding: 0,
  border: 0,
  background: 'transparent',
  color: '#111',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: '0.72rem',
  fontWeight: 800,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  textDecoration: 'underline',
  textUnderlineOffset: '5px',
  textDecorationThickness: '1px',
  [theme.breakpoints.up('md')]: {
    marginBottom: theme.spacing(6),
  },
  '& svg': {
    fontSize: 18,
    transition: 'transform 0.35s ease',
  },
  '&:hover svg': {
    transform: 'translate(3px, -3px)',
  },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 4,
  },
}));
