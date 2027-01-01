import {
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import type { ButtonProps, IconButtonProps } from '@mui/material';

export const YoutubeSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  minWidth: 0,
  marginBottom: theme.spacing(4),
}));

export const ShowcaseContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 2fr)',
  alignItems: 'center',
  gap: '34px',
  width: '100%',
  minWidth: 0,
  padding: '32px 30px',
  overflow: 'hidden',
  isolation: 'isolate',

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

  '&::before': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    top: 0,
    left: '12%',
    width: '30%',
    height: '1px',
    background: '#a6d94a',
    boxShadow: '0 0 15px 3px rgba(166, 217, 74, 0.55)',
  },

  '&::after': {
    content: '""',
    position: 'absolute',
    zIndex: -1,
    right: '-100px',
    bottom: '-180px',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    background: 'rgba(105, 190, 44, 0.10)',
    filter: 'blur(90px)',
    pointerEvents: 'none',
  },

  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr',
    gap: '26px',
    padding: '26px 22px',
  },

  [theme.breakpoints.down('sm')]: {
    gap: '22px',
    padding: '22px 16px',
    borderRadius: '20px',
  },
}));

/* =========================================================
   INTRO
========================================================= */

export const YoutubeIntro = styled(Stack)({
  position: 'relative',
  zIndex: 1,
  minWidth: 0,
  gap: '16px',
});

export const YoutubeBrand = styled(Stack)({
  width: 'fit-content',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  padding: '6px 11px',
  borderRadius: '30px',
  background: 'rgba(255, 255, 255, 0.055)',
  border: '1px solid rgba(255, 255, 255, 0.10)',
  color: '#f4f8f4',

  '& svg': {
    color: '#ff2525',
    fontSize: '18px',
  },
});

export const YoutubeHeading = styled(Typography)(({ theme }) => ({
  color: '#f4f8f4',
  fontSize: 'clamp(21px, 2vw, 29px)',
  fontWeight: 800,
  lineHeight: 1.2,
  letterSpacing: '-0.8px',

  '& span': {
    color: '#ff3434',
  },

  [theme.breakpoints.down('sm')]: {
    fontSize: '23px',
  },
}));

export const YoutubeDescription = styled(Typography)({
  maxWidth: '380px',
  color: 'rgba(229, 239, 232, 0.76)',
  fontSize: '13px',
  lineHeight: 1.7,
});

export const YoutubeChannelButton = styled(Button)<ButtonProps>(({ theme }) => ({
  alignSelf: 'flex-start',
  minHeight: '43px',
  padding: '0 19px',
  gap: '9px',
  borderRadius: '30px',
  background: '#a6d94a',
  color: '#07140d',
  fontSize: '12px',
  fontWeight: 800,
  textTransform: 'none',
  boxShadow: '0 0 20px rgba(166, 217, 74, 0.20)',
  transition: 'all 0.25s ease',

  '&:hover': {
    background: '#b9ed5b',
    boxShadow: '0 0 28px rgba(166, 217, 74, 0.38)',
    transform: 'translateY(-2px)',
  },

  '& svg': {
    fontSize: '16px',
  },

  [theme.breakpoints.down('sm')]: {
    minHeight: '40px',
  },
}));

/* =========================================================
   CAROUSEL
========================================================= */

export const CarouselWrapper = styled(Box)({
  position: 'relative',
  minWidth: 0,
  width: '100%',
});

export const CarouselTrack = styled(Box)({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'calc((100% - 40px) / 3)',
  gap: '20px',
  width: '100%',
  overflowX: 'auto',
  overflowY: 'hidden',
  scrollBehavior: 'smooth',
  scrollSnapType: 'x mandatory',
  scrollbarWidth: 'none',
  overscrollBehaviorX: 'contain',

  '&::-webkit-scrollbar': {
    display: 'none',
  },

  '& > *': {
    scrollSnapAlign: 'start',
  },

  '@media (max-width: 1199px)': {
    gridAutoColumns: 'calc((100% - 20px) / 2)',
  },

  '@media (max-width: 599px)': {
    gridAutoColumns: '85%',
    gap: '14px',
  },
});

export const VideoCard = styled(Box)({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  overflow: 'hidden',
  borderRadius: '18px',
  background: 'rgba(5, 18, 16, 0.85)',
  border: '1px solid rgba(190, 220, 198, 0.20)',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.24)',
  transition:
    'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',

  '&:hover': {
    transform: 'translateY(-5px)',
    borderColor: 'rgba(166, 217, 74, 0.65)',
    boxShadow:
      '0 12px 32px rgba(0, 0, 0, 0.35), 0 0 20px rgba(166, 217, 74, 0.08)',
  },
});

export const VideoThumbnail = styled(Box)({
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 9',
  overflow: 'hidden',
  backgroundColor: '#14251e',
  backgroundPosition: 'center',
  backgroundSize: 'cover',

  '&::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.50) 100%)',
    pointerEvents: 'none',
  },

  '&:hover .video-play': {
    transform: 'translate(-50%, -50%) scale(1.12)',
    background: '#a6d94a',
    color: '#07140d',
  },
});

export const PlayButton = styled(IconButton)<IconButtonProps>({
  position: 'absolute',
  zIndex: 2,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '47px',
  height: '47px',
  color: '#fff',
  background: 'rgba(3, 17, 14, 0.70)',
  border: '1px solid rgba(255, 255, 255, 0.24)',
  backdropFilter: 'blur(8px)',
  transition: 'all 0.25s ease',

  '&:hover': {
    background: '#a6d94a',
    color: '#07140d',
  },

  '& svg': {
    fontSize: '17px',
    marginLeft: '3px',
  },
});

export const VideoDuration = styled(Typography)({
  position: 'absolute',
  zIndex: 2,
  right: '9px',
  bottom: '9px',
  padding: '4px 7px',
  borderRadius: '5px',
  background: 'rgba(0, 0, 0, 0.78)',
  color: '#fff',
  fontSize: '10px',
  fontWeight: 700,
});

export const VideoInformation = styled(Stack)({
  minWidth: 0,
  gap: '8px',
  padding: '11px 12px 12px',
});

export const VideoTitleRow = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  minWidth: 0,

  '& > svg': {
    flexShrink: 0,
    color: '#ff3030',
    fontSize: '19px',
  },
});

export const VideoTitle = styled(Typography)({
  overflow: 'hidden',
  color: '#f3f7f3',
  fontSize: '12px',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
});

export const VideoMetadata = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  gap: '5px',
  paddingLeft: '27px',
  color: 'rgba(222, 233, 225, 0.62)',

  '& svg': {
    fontSize: '12px',
  },

  '& .MuiTypography-root': {
    fontSize: '10px',
  },
});

/* =========================================================
   NAVIGATION
========================================================= */

export const CarouselNavigation = styled(Stack)({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  marginTop: '13px',
});

export const CarouselArrow = styled(IconButton)({
  width: '35px',
  height: '35px',
  color: '#a6d94a',
  border: '1px solid rgba(166, 217, 74, 0.35)',
  background: 'rgba(5, 20, 15, 0.65)',
  transition: 'all 0.2s ease',

  '&:hover': {
    color: '#07140d',
    background: '#a6d94a',
    borderColor: '#a6d94a',
  },

  '& svg': {
    fontSize: '19px',
  },
});

export const CarouselDot = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active }) => ({
  width: active ? '17px' : '8px',
  height: '8px',
  borderRadius: '20px',
  background: active ? '#a6d94a' : 'rgba(220, 240, 220, 0.25)',
  boxShadow: active ? '0 0 10px rgba(166, 217, 74, 0.45)' : 'none',
  transition: 'all 0.25s ease',
}));
