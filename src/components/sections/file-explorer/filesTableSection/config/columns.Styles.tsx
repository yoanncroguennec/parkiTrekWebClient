import { Box, IconButton, styled, Typography } from '@mui/material';

export const ThumbnailImage = styled('img')({
  width: 68,
  height: 46,
  objectFit: 'cover',
  borderRadius: '8px',
  flexShrink: 0,
});

export const ThumbnailIconContainer = styled(Box)({
  width: 46,
  height: 46,
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#101d23',
});

export const FileNameText = styled(Typography)({
  fontSize: 14,
  color: '#aab6bb',
});

export const TypeContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '9.6px',
});

export const TypeIconContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
});

export const TypeText = styled(Typography)({
  fontSize: 14,
  color: '#b1bdc2',
});

export const ActionsContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
});

export const ActionButton = styled(IconButton)({
  color: '#829197',

  '&:hover': {
    color: '#fff',
    backgroundColor: 'transparent',
  },
});
