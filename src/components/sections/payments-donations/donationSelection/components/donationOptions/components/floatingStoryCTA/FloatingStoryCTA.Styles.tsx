import { Box, Button, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { FLOATING_STORY_CTA_RESPONSIVE } from './constants/floatingStoryCTA.constants';

// ======================================================
// ROOT
// ======================================================

export const FloatingStoryRoot = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  bottom: FLOATING_STORY_CTA_RESPONSIVE.position.mobile.bottom,
  right: FLOATING_STORY_CTA_RESPONSIVE.position.mobile.right,
  zIndex: 20,

  [theme.breakpoints.up('sm')]: {
    bottom: FLOATING_STORY_CTA_RESPONSIVE.position.tablet.bottom,
    right: FLOATING_STORY_CTA_RESPONSIVE.position.tablet.right,
  },

  [theme.breakpoints.up('md')]: {
    bottom: FLOATING_STORY_CTA_RESPONSIVE.position.desktop.bottom,
    right: FLOATING_STORY_CTA_RESPONSIVE.position.desktop.right,
  },
}));

// ======================================================
// CURVED PATH
// ======================================================

export const FloatingStoryCurvedPath = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.mobile.bottom,
  right: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.mobile.right,
  transform: `rotate(${FLOATING_STORY_CTA_RESPONSIVE.curvedPath.mobile.rotation})`,
  pointerEvents: 'none',

  [theme.breakpoints.up('sm')]: {
    bottom: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.tablet.bottom,
    right: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.tablet.right,
    transform: `rotate(${FLOATING_STORY_CTA_RESPONSIVE.curvedPath.tablet.rotation})`,
  },

  [theme.breakpoints.up('md')]: {
    bottom: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.desktop.bottom,
    right: FLOATING_STORY_CTA_RESPONSIVE.curvedPath.desktop.right,
    transform: `rotate(${FLOATING_STORY_CTA_RESPONSIVE.curvedPath.desktop.rotation})`,
  },
}));

// ======================================================
// BUTTON
// ======================================================

export const FloatingStoryButton = styled(Button)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  padding: 0,
  minWidth: 0,
  textTransform: 'none',
}));

// ======================================================
// VIDEO
// ======================================================

export const FloatingStoryVideo = styled(Box)(({ theme }) => ({
  width: FLOATING_STORY_CTA_RESPONSIVE.media.mobile.width,
  height: FLOATING_STORY_CTA_RESPONSIVE.media.mobile.height,
  overflow: 'hidden',

  [theme.breakpoints.up('sm')]: {
    width: FLOATING_STORY_CTA_RESPONSIVE.media.tablet.width,
    height: FLOATING_STORY_CTA_RESPONSIVE.media.tablet.height,
  },

  [theme.breakpoints.up('md')]: {
    width: FLOATING_STORY_CTA_RESPONSIVE.media.desktop.width,
    height: FLOATING_STORY_CTA_RESPONSIVE.media.desktop.height,
  },

  '& video': {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
}));

// ======================================================
// TEXT
// ======================================================

export const FloatingStoryText = styled(Typography)(() => ({
  color: '#FFF',
  fontWeight: 900,
  textAlign: 'center',
}));
