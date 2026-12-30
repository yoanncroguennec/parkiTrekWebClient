import { styled, Box, Chip, Stack, Typography } from '@mui/material';

/* =======================================================
   CONTAINER
======================================================= */

export const ActivityContainer = styled(Box)({
  padding: '10px',

  borderRadius: '12px',

  background: '#fff',

  boxShadow: '0 7px 18px rgba(0,0,0,.045)',

  border: '1px solid #edf0ed',
});

/* =======================================================
   HEADER
======================================================= */

export const ActivityHeader = styled(Stack)({
  flexDirection: 'row',

  gap: '8px',

  alignItems: 'center',
});

/* =======================================================
   ICON
======================================================= */

export const ActivityIcon = styled(Box)({
  width: '35px',

  height: '35px',

  minWidth: '35px',

  borderRadius: '8px',

  background: '#e9f7ed',

  color: '#3a9b58',

  display: 'grid',

  placeItems: 'center',

  fontSize: '19px',
});

/* =======================================================
   CONTENT
======================================================= */

export const ActivityContent = styled(Box)({
  flex: 1,

  minWidth: 0,
});

/* =======================================================
   TITLE
======================================================= */

export const ActivityTitle = styled(Typography)({
  fontWeight: 900,

  fontSize: '10.5px',
});

/* =======================================================
   SUBTITLE
======================================================= */

export const ActivitySubtitle = styled(Typography)({
  fontSize: '7.5px',

  color: '#888',
});

/* =======================================================
   TAG
======================================================= */

export const ActivityTag = styled(Chip)({
  height: '19px',

  fontSize: '6.5px',

  background: '#eef8f0',

  color: '#4c9d62',

  fontWeight: 800,
});

/* =======================================================
   DETAILS
======================================================= */

export const ActivityDetails = styled(Stack)({
  marginTop: '6px',

  marginLeft: '40.8px',

  gap: '2px',
});

/* =======================================================
   DETAIL
======================================================= */

export const ActivityDetail = styled(Typography)({
  display: 'flex',

  alignItems: 'center',

  gap: '2.4px',

  fontSize: '7.5px',

  color: '#666',
});
