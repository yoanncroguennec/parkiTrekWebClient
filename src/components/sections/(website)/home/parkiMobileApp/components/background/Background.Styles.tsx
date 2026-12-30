import { styled, Box } from '@mui/material';

export const BackgroundContainer = styled(Box)({
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
});

export const GreenGlow = styled(Box)({
  position: 'absolute',
  top: -250,
  right: -250,
  width: 650,
  height: 650,
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(114,200,137,.17), transparent 68%)',
  filter: 'blur(15px)',
});

export const PinkGlow = styled(Box)({
  position: 'absolute',
  bottom: 80,
  left: -220,
  width: 420,
  height: 420,
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(244,160,235,.13), transparent 68%)',
});

export const Brush = styled(Box)({
  position: 'absolute',
  top: '15%',
  left: '27%',
  width: '45%',
  height: 55,
  background: `
    linear-gradient(
      90deg,
      transparent,
      rgba(114,200,137,.45),
      rgba(114,200,137,.10),
      transparent
    )
  `,
  transform: 'rotate(-6deg)',
  filter: 'blur(2px)',
});

export const Orbit = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: 500,
  height: 500,
  right: '-30%',
  top: '15%',
  borderRadius: '50%',
  border: '1px solid rgba(114,200,137,.16)',
  [theme.breakpoints.up('md')]: {
    width: 720,
    height: 720,
    right: '3%',
    top: '4%',
  },
}));

export const Mountain = styled(Box)(({ theme }) => ({
  position: 'absolute',
  right: '-2%',
  bottom: '-2%',
  width: '100%',
  height: '48%',
  opacity: 0.13,
  background:
    'linear-gradient(145deg, transparent 30%, #4d7958 30%, #4d7958 31%, transparent 31%)',
  clipPath:
    'polygon(0 100%, 12% 62%, 23% 77%, 36% 35%, 47% 65%, 58% 43%, 70% 70%, 82% 30%, 100% 100%)',
  [theme.breakpoints.up('md')]: {
    width: '60%',
  },
}));
