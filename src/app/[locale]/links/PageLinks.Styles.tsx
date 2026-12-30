import { styled, Box, Stack, Typography } from '@mui/material';
import type { BoxProps } from '@mui/material';
import Link from 'next/link';

// PAGE
export const PageLinksContainer = styled(Stack)({
  background: 'linear-gradient(120deg, #d4fc79 0%, #96e6a1 100%)',
  minHeight: '100vh',
  padding: '70px 25px',
  position: 'relative',
  overflow: 'hidden',
});

// BRAND
export const BrandTitle = styled(Typography)({
  display: 'flex',
  alignItems: 'center',
  color: '#fff',
  fontSize: '45px',
  fontWeight: 'bold',
  gap: '8px',
});

export const BrandAccent = styled(Box)<BoxProps>({
  background: 'linear-gradient(90deg,#22c55e,#84cc16,#facc15)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
});

export const BrandSubtitle = styled(Typography)({
  color: '#fff',
});

export const SectionLabel = styled(Typography)({
  color: '#fff',
});

// PILLARS
export const PillarsGrid = styled(Stack)({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '10px',

  '@media (max-width: 600px)': {
    gridTemplateColumns: '1fr',
  },
});

export const PillarCard = styled(Stack)({
  background: `
    radial-gradient(ellipse at 85% 0%, rgba(166, 217, 74, 0.13), transparent 45%),
    radial-gradient(ellipse at 0% 100%, rgba(65, 130, 38, 0.16), transparent 45%),
    linear-gradient(125deg, #10221d 0%, #071512 50%, #091a17 100%)
  `,
  border: '1px solid rgba(166, 217, 74, 0.35)',
  borderRadius: '26px',
  boxShadow: `
    0 0 35px rgba(85, 185, 52, 0.10),
    inset 0 1px 0 rgba(255, 255, 255, 0.07),
    inset 0 -1px 0 rgba(166, 217, 74, 0.10)
  `,
  padding: '15px',
  transition: '.3s ease',

  '&:hover': {
    transform: 'translateY(-5px)',
    borderColor: 'rgba(166, 217, 74, 0.7)',
  },
});

export const PillarIcon = styled(Box)({
  color: '#fff',
  fontSize: '24px',
});

export const PillarTitle = styled(Typography)({
  color: '#fff',
});

export const PillarDescription = styled(Typography)({
  color: '#fff',
});

// WEBSITE CARD
export const WebsiteContainer = styled(Stack)({
  marginTop: '40px',
});

export const WebsiteCard = styled(Box)({
  position: 'relative',
  width: '260px',
  height: '290px',
  margin: '0 24px',
  background: '#fff',
  borderRadius: '24%',
  transition: '.4s ease-in-out',

  '&:hover': {
    transform: 'scale(1.05)',
  },

  '&:hover .earth-model': {
    transform: 'scale(1.08)',
  },
});

export const EarthModelWrapper = styled(Box)({
  position: 'absolute',
  top: '-104px',
  left: '12.5%',
  width: '75%',
  height: '195px',
  transition: '.4s ease-in-out',
  filter: 'drop-shadow(0 0 30px rgba(0, 0, 0, .3))',

  '&:hover': {
    filter: 'drop-shadow(0 0 30px rgba(0, 0, 0, .36))',
  },
});

export const WebsiteContent = styled(Box)({
  padding: '0 14px',
  marginTop: '100px',
});

export const WebsiteTitle = styled(Typography)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#000',
  fontSize: '30px',
  fontWeight: 'bold',
  textAlign: 'center',
  gap: '8px',
});

export const WebsiteDescription = styled(Typography)({
  color: '#2a2f4399',
  fontSize: '18px',
  fontWeight: '500',
  textAlign: 'justify',
  marginTop: '6px',
});

export const WebsiteArrow = styled(Link)({
  cursor: 'pointer',
  position: 'absolute',
  left: '98px',
  bottom: '-32px',
  width: '64px',
  height: '64px',
  lineHeight: '64px',
  textAlign: 'center',
  borderRadius: '50%',
  border: '5px solid #fff',
  background: 'linear-gradient(112deg, #fe8c30 15%, #ff356d 100%)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: '.3s ease',

  '&:hover': {
    transform: 'translateX(5px)',
  },
});
