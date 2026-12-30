import { Box, ButtonBase, styled } from '@mui/material';

/* =========================================================
   CONTAINER
========================================================= */

export const PrimaryBreadcrumbContainer = styled(Box)(({ theme }) => ({
  width: '100%',
  minWidth: 0,

  overflow: 'hidden',

  '& .MuiBreadcrumbs-ol': {
    flexWrap: 'nowrap',
    minWidth: 0,
  },

  '& .MuiBreadcrumbs-li': {
    minWidth: 0,
  },

  '& .MuiBreadcrumbs-separator': {
    display: 'flex',
    alignItems: 'center',

    marginLeft: '5px',
    marginRight: '5px',

    flexShrink: 0,
  },

  [theme.breakpoints.up('md')]: {
    '& .MuiBreadcrumbs-separator': {
      marginLeft: '8px',
      marginRight: '8px',
    },
  },
}));

/* =========================================================
   BREADCRUMB ITEM
========================================================= */

export const PrimaryBreadcrumbItem = styled(ButtonBase)(({ theme }) => ({
  display: 'block',

  maxWidth: '150px',
  minWidth: 0,

  padding: 0,

  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',

  border: 0,
  borderRadius: 0,

  background: 'none',

  color: '#FFFFFF',

  fontFamily: 'inherit',
  fontSize: '12px',
  fontWeight: 500,

  lineHeight: 1.5,

  textAlign: 'left',

  cursor: 'pointer',

  transition: 'color 0.2s ease',

  '&:hover': {
    color: theme.palette.primary.main,
    textDecoration: 'underline',
    background: 'transparent',
  },

  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: '4px',
    borderRadius: '3px',
  },

  [theme.breakpoints.up('md')]: {
    maxWidth: '220px',
    fontSize: '13px',
  },
}));
