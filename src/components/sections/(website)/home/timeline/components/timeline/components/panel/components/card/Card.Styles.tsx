import { styled, Box, Stack, Typography, TypographyProps } from '@mui/material';

export const JourneyCardContainer = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  zIndex: 8,
  right: -40,
  bottom: 85,
  width: 340,
  padding: '28px',
  borderRadius: '24px',
  background: 'rgba(255,255,255,.68)',
  border: '1px solid rgba(17,17,17,.08)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 25px 70px rgba(17,17,17,.08)',
  [theme.breakpoints.up('md')]: {
    right: -40,
    bottom: 85,
    width: 340,
  },
  [theme.breakpoints.up('lg')]: {
    right: -20,
    bottom: 105,
    width: 390,
  },
}));

export const IconWrapper = styled(Box)({
  width: '50px',
  height: '50px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '16px',
  color: '#72C889',
  background: 'rgba(114,200,137,.12)',
  marginBottom: '16px',
});

export const Category = styled(Typography)({
  fontSize: '10px',
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: '2px',
  color: '#72C889',
  marginBottom: '8px',
  textTransform: 'uppercase',
});

export const Title = styled(Typography)<TypographyProps>(({ theme }) => ({
  fontSize: '27px',
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: '-1.35px',
  marginBottom: '12px',
  color: '#111',
  [theme.breakpoints.up('md')]: {
    fontSize: '27px',
  },
  [theme.breakpoints.up('lg')]: {
    fontSize: '32px',

    letterSpacing: '-1.6px',
  },
}));

export const Description = styled(Typography)<TypographyProps>({
  fontSize: '14px',
  lineHeight: 1.7,
  color: 'rgba(17,17,17,.55)',
});

export const Action = styled(Stack)({
  alignItems: 'center',
  flexDirection: 'row',
  marginTop: '20px',
  fontSize: '10px',
  fontWeight: 900,
  letterSpacing: '1.5px',
  color: '#111',
  textTransform: 'uppercase',
});
