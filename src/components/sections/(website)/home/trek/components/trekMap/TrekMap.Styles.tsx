import { Box, styled } from '@mui/material';

export const Map = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minHeight: '430px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  [theme.breakpoints.up('md')]: {
    minHeight: '550px',
  },
}));

interface MapGlowProps {
  backgroundCountryFlagMapGlow?: string;
}

export const MapGlow = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'backgroundCountryFlagMapGlow',
})<MapGlowProps>(({ backgroundCountryFlagMapGlow }) => ({
  position: 'absolute',
  width: '300px',
  height: '300px',
  borderRadius: '50%',
  background: backgroundCountryFlagMapGlow ?? 'rgba(83, 160, 100, 0.13)',
  filter: 'blur(12px)',
  pointerEvents: 'none',
}));

export const MapContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '900px',
  margin: '0 auto',

  [theme.breakpoints.up('md')]: {
    maxWidth: '900px',
  },
}));
