import { styled, Box } from '@mui/material';
import type { BoxProps } from '@mui/material';

export const AppSection = styled(Box)<BoxProps>({
  position: 'relative',
  minHeight: '100vh',
  overflow: 'hidden',
  background: `
    radial-gradient(
      circle at 82% 22%,
      rgba(114,200,137,.10),
      transparent 28%
    ),
    linear-gradient(
      180deg,
      #ffffff 0%,
      #fbfdfb 55%,
      #f0f7f1 100%
    )
  `,
});

export const AppContent = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 5,
  width: '92%',
  minHeight: '100vh',
  marginLeft: 'auto',
  marginRight: 'auto',
  display: 'grid',
  gridTemplateColumns: '1fr',
  alignItems: 'center',
  gap: 56,
  paddingTop: 80,
  paddingBottom: 80,
  [theme.breakpoints.up('md')]: {
    paddingTop: 96,
    paddingBottom: 96,
  },
  [theme.breakpoints.up('lg')]: {
    width: 'min(1600px, 92%)',
    gridTemplateColumns: '0.85fr 1.15fr 1fr',
    gap: 24,
  },
}));

export const AppIntroColumn = styled(Box)({
  position: 'relative',
});

export const AppPhonesColumn = styled(Box)({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const AppFeaturesColumn = styled(Box)({
  position: 'relative',
});
