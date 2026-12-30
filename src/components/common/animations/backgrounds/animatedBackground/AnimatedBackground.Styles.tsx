import { Box, styled } from '@mui/material';

import {
  BACKGROUND_WAVE_MASK_DESKTOP,
  BACKGROUND_WAVE_MASK_MOBILE,
  BACKGROUND_GRADIENT,
  BACKGROUND_GRADIENT_ANIMATED,
} from './constants/AnimatedBackground.constants';

/* =========================================================
   WAVE MASK STYLES
========================================================= */

const WAVE_MASK_STYLES = {
  maskImage: BACKGROUND_WAVE_MASK_DESKTOP,
  WebkitMaskImage: BACKGROUND_WAVE_MASK_DESKTOP,

  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',

  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',

  maskPosition: 'center',
  WebkitMaskPosition: 'center',

  '@media (max-width: 599.95px)': {
    maskImage: BACKGROUND_WAVE_MASK_MOBILE,
    WebkitMaskImage: BACKGROUND_WAVE_MASK_MOBILE,
  },
};

export const AnimatedBackgroundContainer = styled(Box)({
  position: 'relative',
  minHeight: '100vh',
  width: '100%',
  overflow: 'hidden',
  isolation: 'isolate',
  top: '-330px',
});

/* =========================================================
   BACKGROUND LAYER 1
========================================================= */

export const BackgroundLayer = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 0,

  background: BACKGROUND_GRADIENT,

  ...WAVE_MASK_STYLES,
});

/* =========================================================
   BACKGROUND LAYER 2
========================================================= */

export const BackgroundLayerAnimated = styled(Box)({
  position: 'absolute',
  inset: 0,
  zIndex: 1,

  opacity: 0,

  background: BACKGROUND_GRADIENT_ANIMATED,

  ...WAVE_MASK_STYLES,
});

/* =========================================================
   CONTENT
========================================================= */

export const Content = styled(Box)({
  position: 'relative',
  zIndex: 2,

  minHeight: '100vh',

  padding: '250px 0 100px',
});
