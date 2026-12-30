import { styled, Stack, Typography, Chip } from '@mui/material';

import type { StackProps, TypographyProps, ChipProps } from '@mui/material';

// SCREEN CONTAINER
export const ActivitiesScreenContainer = styled(Stack)<StackProps>({
  height: '100%',
  padding: 16,
  paddingTop: 40,
  background: '#f7faf7',
});

// TITLE
export const ActivitiesTitle = styled(Typography)<TypographyProps>({
  margin: 0,
  fontFamily: "Georgia, 'Times New Roman', serif",
  fontSize: 24,
  lineHeight: 0.95,
  fontWeight: 900,
});

// TITLE ACCENT
export const ActivitiesTitleAccent = styled(Typography)<TypographyProps>({
  display: 'inline',
  color: '#72C889',
  fontSize: 'inherit',
  fontWeight: 'inherit',
  lineHeight: 'inherit',
});

// FILTERS
export const ActivitiesFilters = styled(Stack)<StackProps>({
  flexDirection: 'row',
});

// FILTER CHIP
interface ActivitiesChipProps extends ChipProps {
  active?: boolean;
}

export const Activities = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'active',
})<ActivitiesChipProps>(({ active = false }) => ({
  height: 24,
  fontSize: 8,
  background: active ? '#72C889' : '#fff',
  color: active ? '#fff' : '#777',
  fontWeight: 700,
  borderRadius: 999,

  '& .MuiChip-label': {
    paddingInline: 12,
  },
}));
