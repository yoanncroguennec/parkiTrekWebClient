import {
  Box,
  BoxProps,
  Typography,
  TypographyProps,
  styled,
} from '@mui/material';

export const PostContentContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 3,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',

  [theme.breakpoints.up('md')]: {
    gap: '36px',
  },
}));

/* =======================================================
   TITLE
======================================================= */

export const PostTitle = styled(Box)({
  position: 'relative',
});

interface TitleLineProps {
  indented?: boolean;
}

export const TitleLine = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'indented',
})<TitleLineProps & TypographyProps>(({ theme, indented }) => ({
  fontSize: '27px',
  fontWeight: 950,
  lineHeight: 0.82,
  letterSpacing: '-1.4px',
  color: '#080908',
  whiteSpace: 'nowrap',
  marginLeft: indented ? '7%' : 0,

  [theme.breakpoints.up('md')]: {
    fontSize: '48px',
    lineHeight: 0.74,
    letterSpacing: '-2.7px',
    marginLeft: indented ? '9%' : 0,
  },
}));

/* =======================================================
   FOOTER
======================================================= */

export const PostFooter = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '24px',
  paddingLeft: 0,
  paddingTop: '8px',

  [theme.breakpoints.up('md')]: {
    paddingLeft: '1%',
    paddingTop: '12px',
  },
}));

export const PostFooterText = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    margin: 0,
    maxWidth: '52%',
    fontSize: '11px',
    lineHeight: 1.45,
    letterSpacing: '0.1px',
    color: 'rgba(0,0,0,.6)',

    [theme.breakpoints.up('md')]: {
      maxWidth: '350px',
      fontSize: '13px',
      lineHeight: 1.55,
      letterSpacing: '0.2px',
    },
  }),
);

/* =======================================================
   ARROW
======================================================= */

export const PostArrow = styled(Box)<BoxProps>(({ theme }) => ({
  flexShrink: 0,
  width: '58px',
  aspectRatio: '1',
  borderRadius: '50%',
  background: '#080908',
  color: '#72C889',
  display: 'grid',
  placeItems: 'center',
  fontSize: '21px',
  transition: 'transform .5s cubic-bezier(.76,0,.24,1)',

  '&:hover': {
    transform: 'scale(1.12)',
  },

  [theme.breakpoints.up('md')]: {
    width: '82px',
    fontSize: '30px',
  },
}));
