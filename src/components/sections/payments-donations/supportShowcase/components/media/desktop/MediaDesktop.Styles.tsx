import type { CSSProperties } from 'react';

import { MEDIA_DESKTOP_MASK } from './constants/MediaDesktop.constants';

/* =========================================================
   VIDEO MASK
========================================================= */

export const VIDEO_MASK_STYLES: CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',

  maskImage: MEDIA_DESKTOP_MASK,
  WebkitMaskImage: MEDIA_DESKTOP_MASK,

  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',

  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
};
