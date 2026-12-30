import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  styled,
} from '@mui/material';

/* =========================================================
   FOLDER EXPLORER TOOLBAR
========================================================= */

export const FolderExplorerToolbarContainer = styled(Stack)(({ theme }) => ({
  width: '100%',
  minWidth: 0,

  justifyContent: 'space-between',
  alignItems: 'center',

  flexDirection: 'row',

  gap: '12px',

  marginBottom: '20px',

  // DESKTOP
  [theme.breakpoints.up('md')]: {
    gap: '20px',
    marginBottom: '28px',
  },
}));

/* =========================================================
   CONTENT TOOLBAR TITLE
========================================================= */

export const ContentToolbarTitle = styled(Stack)(({ theme }) => ({
  minWidth: 0,

  flexDirection: 'row',
  alignItems: 'center',

  gap: '9px',

  color: '#dfe6e8',

  textTransform: 'uppercase',

  '& > svg': {
    flexShrink: 0,
    fontSize: '17px',
    color: '#a6d94a',
  },

  '& .MuiTypography-root': {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',

    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.8px',
  },

  // DESKTOP
  [theme.breakpoints.up('md')]: {
    gap: '15px',

    '& > svg': {
      fontSize: '20px',
    },

    '& .MuiTypography-root': {
      fontSize: '14px',
      letterSpacing: '1px',
    },
  },
}));

/* =========================================================
   SECTION ACTIONS
========================================================= */

export const SectionActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  flexShrink: 0,

  position: 'relative',

  gap: '5px',

  // DESKTOP
  [theme.breakpoints.up('md')]: {
    gap: '10px',
  },

  // MENU TROIS POINTS
  '& > *': {
    position: 'relative',
    flexShrink: 0,
  },
}));

/* =========================================================
   VIEW BUTTON
========================================================= */

export const ViewButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ theme, active = false }) => ({
  width: '36px',
  height: '36px',

  flexShrink: 0,

  color: active ? '#a6d94a' : '#8b999e',

  borderRadius: '9px',

  background: active ? 'rgba(166, 217, 74, 0.08)' : 'transparent',

  border: active
    ? '1px solid rgba(166, 217, 74, 0.12)'
    : '1px solid transparent',

  '& svg': {
    fontSize: '17px',
  },

  '&:hover': {
    background: 'rgba(166, 217, 74, 0.08)',
  },

  // DESKTOP
  [theme.breakpoints.up('md')]: {
    width: '42px',
    height: '42px',

    borderRadius: '10px',

    '& svg': {
      fontSize: '19px',
    },
  },
}));

/* =========================================================
   SORT BUTTON
========================================================= */

export const SortButton = styled(Button)(({ theme }) => ({
  minWidth: 'auto',
  height: '36px',

  marginLeft: '2px',

  padding: '0 9px',

  whiteSpace: 'nowrap',

  color: '#dfe5e7',

  fontSize: '11px',
  fontWeight: 600,

  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '9px',

  '& .MuiButton-endIcon': {
    marginLeft: '5px',
  },

  '& .MuiButton-endIcon svg': {
    fontSize: '15px',
  },

  '&:hover': {
    background: 'rgba(255, 255, 255, 0.05)',
  },

  // DESKTOP
  [theme.breakpoints.up('md')]: {
    height: '50px',

    marginLeft: '10px',

    padding: '0 18px',

    fontSize: '13px',

    borderRadius: '13px',

    '& .MuiButton-endIcon': {
      marginLeft: '8px',
    },

    '& .MuiButton-endIcon svg': {
      fontSize: '18px',
    },
  },
}));
