import { styled } from '@mui/material';

export const RegionSvg = styled('svg')({
  display: 'block',
  width: '100%',
  height: 'auto',
  overflow: 'visible',
});

export const Region = styled('path')({
  cursor: 'pointer',
  transformBox: 'fill-box',
  transformOrigin: 'center',
  strokeWidth: 1.5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
  vectorEffect: 'non-scaling-stroke',
});

export const RegionRoute = styled('path')({
  fill: 'none',
  stroke: '#FF6B22',
  strokeWidth: 8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
});

export const MapDot = styled('circle')({
  fill: '#FF6B22',
  stroke: '#FFFFFF',
  strokeWidth: 5,
  transformBox: 'fill-box',
  transformOrigin: 'center',
  vectorEffect: 'non-scaling-stroke',
});
