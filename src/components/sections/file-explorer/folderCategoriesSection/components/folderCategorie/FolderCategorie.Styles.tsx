import { styled } from '@mui/material/styles';
import { Box, IconButton, Stack, Typography } from '@mui/material';

/* =========================================================
   TYPES
========================================================= */

type IconContainerProps = {
  folderColor: string[];
};

type CardWrapperProps = {
  folderColor: string[];
  selected: boolean;
  hovered: boolean;
};

export const CardWrapper = styled(Box, {
  shouldForwardProp: (prop) =>
    prop !== 'folderColor' && prop !== 'selected' && prop !== 'hovered',
})<CardWrapperProps>(({ theme, folderColor, selected, hovered }) => ({
  position: 'relative',
  width: '100%',
  maxWidth: '100%',
  aspectRatio: '1.4',
  padding: '4px',
  borderRadius: '18px',
  overflow: 'hidden',
  cursor: 'pointer',
  background: `linear-gradient(
    135deg,
    #ffffff 0%,
    #dce8df 45%,
    ${folderColor[0]} 100%
  )`,
  boxShadow:
    selected || hovered
      ? '0 0 28px rgba(174, 255, 22, 0.24), 0 28px 70px rgba(8, 246, 202, 0.45)'
      : '0 0 18px rgba(166, 217, 74, 0.16), 0 20px 60px rgba(0, 0, 0, 0.35)',
  transform:
    selected || hovered ? 'rotate(0deg) translateY(0px)' : 'rotate(-2deg)',
  transition: 'transform 0.35s ease, box-shadow 0.35s ease',

  [theme.breakpoints.up('md')]: {
    maxWidth: '500px',
    aspectRatio: '1.35',
    padding: '5px',
    borderRadius: '28px',
    '&:hover': {
      transform: 'rotate(0deg) translateY(0px)',

      boxShadow:
        '0 0 28px rgba(174, 255, 22, 0.24), 0 28px 70px rgba(8, 246, 202, 0.45)',
    },
  },

  // INNER BACKGROUND
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '4px',
    borderRadius: '14px',
    background: '#071510',
    zIndex: 0,

    [theme.breakpoints.up('md')]: {
      inset: '5px',
      borderRadius: '23px',
    },
  },

  // Keep card content above the inner background
  '& > *': {
    position: 'absolute',
    zIndex: 1,
  },
}));

export const CardImage = styled(Box)(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  transform: 'scale(1.01)',
  transition: 'transform 0.8s ease',
  [theme.breakpoints.up('md')]: {
    [`${CardWrapper}:hover &`]: {
      transform: 'scale(1.15)',
    },
  },
}));

export const ImageOverlay = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(180deg, rgba(4, 12, 16, 0.02) 15%, rgba(4, 12, 16, 0.08) 38%, rgba(3, 16, 12, 0.92) 82%, rgba(3, 13, 10, 0.98) 100%)',
}));

export const GreenShape = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: '-8%',
  bottom: '-17%',
  width: '120%',
  height: '57%',
  background: 'linear-gradient(135deg, #4d810e 0%, #294e0d 42%, #071b0e 100%)',
  clipPath:
    'polygon(0 20%, 15% 0, 31% 8%, 46% 31%, 64% 42%, 82% 53%, 100% 57%, 100% 100%, 0 100%)',
  filter: 'drop-shadow(0 -10px 18px rgba(0, 0, 0, 0.18))',

  [theme.breakpoints.up('md')]: {
    height: '57%',
  },
}));

export const MenuButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  top: '12px',
  right: '12px',
  width: '34px',
  height: '34px',
  color: 'rgba(255, 255, 255, 0.8)',
  background: 'rgba(5, 15, 17, 0.35)',
  backdropFilter: 'blur(8px)',
  '& svg': {
    fontSize: '19px',
  },
  '&:hover': {
    background: 'rgba(166, 217, 74, 0.16)',
  },

  [theme.breakpoints.up('md')]: {
    top: '18px',
    right: '18px',
    width: '38px',
    height: '38px',
    '& svg': {
      fontSize: '21px',
    },
  },
}));

export const Content = styled(Stack)(({ theme }) => ({
  position: 'absolute',
  left: '17px',
  right: '17px',
  bottom: '16px',
  flexDirection: 'row',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '10px',

  [theme.breakpoints.up('md')]: {
    left: '32px',
    right: '32px',
    bottom: '27px',
    gap: '20px',
  },
}));

export const ContentLeft = styled(Stack)(() => ({
  minWidth: 0,
  flexDirection: 'column',
}));

export const IconContainer = styled(Stack, {
  shouldForwardProp: (prop) => prop !== 'folderColor',
})<IconContainerProps>(({ theme, folderColor }) => ({
  width: '44px',
  height: '44px',
  marginBottom: '9px',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#f4ffe5',
  borderRadius: '13px',
  background: `linear-gradient(145deg, ${folderColor})`,
  boxShadow: '0 8px 25px rgba(120, 180, 35, 0.3)',
  '& svg': {
    fontSize: '23px',
  },

  [theme.breakpoints.up('md')]: {
    width: '62px',
    height: '62px',
    marginBottom: '14px',
    borderRadius: '18px',
    '& svg': {
      fontSize: '31px',
    },
  },
}));

export const CardTitle = styled(Typography)(({ theme }) => ({
  color: '#ffffff',
  fontSize: 'clamp(19px, 5vw, 24px)',
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: '0.5px',
  textTransform: 'uppercase',
  [theme.breakpoints.up('md')]: {
    fontSize: '31px',
    letterSpacing: '1px',
  },
}));

export const CardMeta = styled(Typography)(({ theme }) => ({
  marginTop: '7px',
  color: 'rgba(222, 233, 222, 0.72)',
  fontSize: '11px',
  fontWeight: 500,

  [theme.breakpoints.up('md')]: {
    marginTop: '9px',
    fontSize: '15px',
  },
}));

export const ArrowButton = styled(IconButton)(({ theme }) => ({
  width: '43px',
  height: '43px',
  flexShrink: 0,
  color: '#d8ff75',
  border: '1px solid rgba(166, 217, 74, 0.42)',
  background: 'rgba(4, 16, 12, 0.35)',
  backdropFilter: 'blur(8px)',
  transition: 'background 0.25s ease, transform 0.25s ease',
  '& svg': {
    fontSize: '21px',
  },
  '&:hover': {
    background: 'rgba(166, 217, 74, 0.15)',
    transform: 'translateX(3px)',
  },

  [theme.breakpoints.up('md')]: {
    width: '58px',
    height: '58px',
    '& svg': {
      fontSize: '27px',
    },
  },
}));
