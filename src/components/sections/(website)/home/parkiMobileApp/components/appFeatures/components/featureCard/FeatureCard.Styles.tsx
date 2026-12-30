import { Box, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

/* =======================================================
   CARD
======================================================= */

export const FeatureCardContainer = styled(Box)({
  position: 'relative',

  padding: '12px',

  borderRadius: '14px',

  background: 'rgba(255,255,255,.82)',

  backdropFilter: 'blur(20px)',

  border: '1px solid rgba(0,0,0,.055)',

  boxShadow: '0 14px 35px rgba(0,0,0,.055)',

  transition: 'transform .35s ease, box-shadow .35s ease',

  '&:hover': {
    transform: 'translateX(-8px)',

    boxShadow: '0 25px 55px rgba(0,0,0,.11)',
  },
});

/* =======================================================
   CONTENT ROW
======================================================= */

export const FeatureContent = styled(Stack)({
  flexDirection: 'row',

  gap: '11px',

  alignItems: 'flex-start',
});

/* =======================================================
   ICON
======================================================= */

export const FeatureIcon = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'featureColor',
})<{
  featureColor: string;
}>(({ featureColor }) => ({
  width: '44px',
  height: '44px',
  minWidth: '44px',
  borderRadius: '10px',
  display: 'grid',
  placeItems: 'center',
  background: `${featureColor}15`,
  color: featureColor,
  fontSize: '23px',
}));

/* =======================================================
   CONTENT
======================================================= */

export const FeatureBody = styled(Box)({
  flex: 1,

  minWidth: 0,
});

/* =======================================================
   HEADER
======================================================= */

export const FeatureHeader = styled(Stack)({
  flexDirection: 'row',

  justifyContent: 'space-between',

  alignItems: 'center',
});

/* =======================================================
   TITLE
======================================================= */

export const FeatureTitle = styled(Typography)({
  fontWeight: 900,

  fontSize: '13px',

  color: '#171717',
});

/* =======================================================
   DESCRIPTION
======================================================= */

export const FeatureDescription = styled(Typography)({
  marginTop: '2px',

  fontSize: '9.5px',

  color: '#777',

  lineHeight: 1.35,
});

/* =======================================================
   ITEMS
======================================================= */

export const FeatureItems = styled(Stack)({
  marginTop: '7px',

  gap: '1.5px',
});

/* =======================================================
   ITEM
======================================================= */

export const FeatureItem = styled(Typography)({
  display: 'flex',

  alignItems: 'center',

  gap: '3px',

  fontSize: '8.5px',

  color: '#686868',
});
