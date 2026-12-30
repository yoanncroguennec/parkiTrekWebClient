import {
  IconButton,
  Stack,
  Typography,
  styled,
  Menu,
  MenuItem,
} from '@mui/material';
import type { TypographyProps } from '@mui/material';

import { motion } from 'framer-motion';
import Image from 'next/image';

/* =========================================================
   TYPES
========================================================= */

type FolderCardContainerProps = {
  isSelected: boolean;
};

/* =========================================================
   FOLDER CARD CONTAINER
========================================================= */

export const FolderCardContainer = styled(Stack, {
  shouldForwardProp: (prop) => prop !== 'isSelected',
})<FolderCardContainerProps>(({ theme, isSelected }) => ({
  position: 'relative',

  width: '100%',
  minWidth: 0,
  minHeight: '155px',

  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',

  gap: '9px',

  padding: '16px 12px',

  overflow: 'hidden',

  borderRadius: '18px',

  cursor: 'grab',

  userSelect: 'none',
  WebkitUserSelect: 'none',

  touchAction: 'manipulation',

  background: isSelected
    ? 'linear-gradient(145deg, rgba(45, 75, 49, 0.92), rgba(9, 28, 23, 0.98))'
    : 'linear-gradient(145deg, rgba(31, 49, 45, 0.88), rgba(7, 21, 23, 0.96))',

  border: isSelected
    ? '1px solid rgba(166, 217, 74, 0.85)'
    : '1px solid rgba(174, 216, 190, 0.22)',

  boxShadow: isSelected
    ? '0 0 0 1px rgba(166, 217, 74, 0.12), 0 0 25px rgba(166, 217, 74, 0.22), 0 15px 35px rgba(0, 0, 0, 0.3)'
    : '0 8px 25px rgba(0, 0, 0, 0.22)',

  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',

  transition:
    'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',

  '&::before': {
    content: '""',

    position: 'absolute',
    inset: 0,

    pointerEvents: 'none',

    background: isSelected
      ? 'radial-gradient(circle at 50% 100%, rgba(166, 217, 74, 0.16), transparent 65%)'
      : 'radial-gradient(circle at 50% 100%, rgba(166, 217, 74, 0.07), transparent 65%)',
  },

  '&:active': {
    cursor: 'grabbing',
  },

  /* DESKTOP */

  [theme.breakpoints.up('md')]: {
    minHeight: '185px',

    gap: '11px',

    padding: '22px 16px',

    borderRadius: '22px',

    '&:hover': {
      borderColor: 'rgba(166, 217, 74, 0.65)',

      boxShadow:
        '0 0 22px rgba(166, 217, 74, 0.13), 0 15px 35px rgba(0, 0, 0, 0.3)',

      background:
        'linear-gradient(145deg, rgba(39, 62, 51, 0.95), rgba(8, 25, 22, 0.98))',
    },
  },
}));

/* =========================================================
   FOLDER CARD ICON
========================================================= */

export const FolderCardIcon = styled(motion.div)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,

  display: 'flex',

  width: '48px',
  height: '48px',

  flexShrink: 0,

  alignItems: 'center',
  justifyContent: 'center',

  filter: 'drop-shadow(0 5px 12px rgba(0, 0, 0, 0.25))',

  [theme.breakpoints.up('md')]: {
    width: '58px',
    height: '58px',
  },
}));

/* =========================================================
   FOLDER CARD IMAGE
========================================================= */

export const FolderCardImage = styled(Image)({
  display: 'block',

  width: '100%',
  height: '100%',

  objectFit: 'contain',
});

/* =========================================================
   FOLDER CARD TITLE
========================================================= */

export const FolderCardTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    position: 'relative',
    zIndex: 1,

    width: '100%',
    maxWidth: '100%',

    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',

    color: '#f4f8f4',

    fontSize: '12px',
    fontWeight: 700,

    textAlign: 'center',

    letterSpacing: '0.2px',

    [theme.breakpoints.up('md')]: {
      fontSize: '14px',
      letterSpacing: '0.3px',
    },
  }),
);

/* =========================================================
   FOLDER CARD INPUT
========================================================= */

export const FolderCardInput = styled('input')(({ theme }) => ({
  position: 'relative',
  zIndex: 1,

  width: '100%',
  minWidth: 0,

  padding: '7px 8px',

  textAlign: 'center',

  fontSize: '12px',
  fontWeight: 600,

  color: '#f4f8f4',

  background: 'rgba(4, 16, 14, 0.9)',

  border: '1px solid rgba(166, 217, 74, 0.65)',
  borderRadius: '8px',

  outline: 'none',

  boxShadow: '0 0 12px rgba(166, 217, 74, 0.1)',

  '&:focus': {
    borderColor: '#a6d94a',
    boxShadow: '0 0 15px rgba(166, 217, 74, 0.2)',
  },

  [theme.breakpoints.up('md')]: {
    padding: '8px 10px',
    fontSize: '13px',
  },
}));

/* =========================================================
   MENU BUTTON
========================================================= */

export const MenuButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',

  zIndex: 3,

  top: '12px',
  right: '12px',

  width: '34px',
  height: '34px',

  color: 'rgba(255, 255, 255, 0.8)',

  background: 'rgba(5, 15, 17, 0.55)',

  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',

  '& svg': {
    fontSize: '19px',
  },

  '&:hover': {
    color: '#a6d94a',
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

/* =========================================================
   FOLDER CARD MENU
========================================================= */

export const FolderCardMenu = styled(Menu)(() => ({
  '& .MuiPaper-root': {
    minWidth: '165px',

    padding: '6px',

    color: '#f4f8f4',

    background: 'rgba(9, 24, 21, 0.97)',

    border: '1px solid rgba(166, 217, 74, 0.22)',
    borderRadius: '12px',

    backdropFilter: 'blur(18px)',
    WebkitBackdropFilter: 'blur(18px)',

    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45)',
  },

  '& .MuiList-root': {
    padding: 0,
  },
}));

/* =========================================================
   FOLDER CARD MENU ITEM
========================================================= */

export const FolderCardMenuItem = styled(MenuItem)(({ theme }) => ({
  display: 'flex',

  alignItems: 'center',

  gap: '11px',

  minHeight: '40px',

  padding: '9px 12px',

  color: '#e6eee8',

  fontSize: '12px',
  fontWeight: 600,

  borderRadius: '8px',

  transition: 'background 0.2s ease, color 0.2s ease',

  '& svg': {
    fontSize: '16px',
    color: '#a6d94a',
  },

  '&:hover': {
    background: 'rgba(166, 217, 74, 0.12)',
    color: '#a6d94a',
  },

  '&.delete-item': {
    color: '#ff7777',

    '& svg': {
      color: '#ff7777',
    },

    '&:hover': {
      background: 'rgba(255, 75, 75, 0.12)',
      color: '#ff9292',
    },
  },

  [theme.breakpoints.up('md')]: {
    minHeight: '42px',
    fontSize: '13px',
  },
}));
