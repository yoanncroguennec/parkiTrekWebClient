'use client';

import { Box, styled } from '@mui/material';

type BackgroundGlowContainerProps = {
  backgroundColor: string;
  bottom?: string;
  height: string;
  left?: string;
  right?: string;
  top?: string;
  width: string;
};

export const BackgroundGlowContainer = styled(Box, {
  shouldForwardProp: (prop) =>
    ![
      'backgroundColor',
      'bottom',
      'height',
      'left',
      'right',
      'top',
      'width',
    ].includes(prop as string),
})<BackgroundGlowContainerProps>(
  ({ backgroundColor, bottom, height, left, right, top, width }) => ({
    position: 'fixed',
    borderRadius: '50%',
    pointerEvents: 'none',
    filter: 'blur(100px)',
    opacity: 0.25,

    backgroundColor,

    bottom,
    height,
    left,
    right,
    top,
    width,
  }),
);
