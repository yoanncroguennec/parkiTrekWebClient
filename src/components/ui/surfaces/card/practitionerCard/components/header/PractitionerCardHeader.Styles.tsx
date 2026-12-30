'use client';

import { styled, Stack, Avatar, Chip, Typography } from '@mui/material';

interface ProfessionStyleProps {
  backgroundColorConfig: string;
  colorConfig: string;
}

// HEADER
export const Header = styled(Stack)(({ theme }) => ({
  width: '100%',
  minWidth: 0,

  flexDirection: 'row',
  gap: theme.spacing(1.25),
  alignItems: 'flex-start',

  [theme.breakpoints.up('md')]: {
    gap: theme.spacing(1.5),
    alignItems: 'center',
  },
}));

// AVATAR
export const PractitionerAvatar = styled(Avatar, {
  shouldForwardProp: (prop) =>
    prop !== 'backgroundColorConfig' && prop !== 'colorConfig',
})<ProfessionStyleProps>(({ theme, backgroundColorConfig, colorConfig }) => ({
  width: 48,
  height: 48,

  flexShrink: 0,

  backgroundColor: backgroundColorConfig,
  color: colorConfig,

  fontSize: 17,
  fontWeight: 800,

  [theme.breakpoints.up('md')]: {
    width: 58,
    height: 58,
    fontSize: 20,
  },
}));

// CONTENU HEADER
export const HeaderContent = styled(Stack)({
  flex: 1,
  minWidth: 0,
  gap: 4,
});

// LIGNE DU TITRE
export const HeaderTop = styled(Stack)(({ theme }) => ({
  width: '100%',
  minWidth: 0,

  alignItems: 'flex-start',
  flexDirection: 'column',

  gap: theme.spacing(0.75),

  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
  },
}));

// NOM DU PRATICIEN
export const PractitionerName = styled(Typography)(({ theme }) => ({
  minWidth: 0,

  fontSize: '15px',
  fontWeight: 800,
  lineHeight: 1.3,

  overflowWrap: 'anywhere',

  [theme.breakpoints.up('md')]: {
    fontSize: '18px',
  },
}));

// BADGE PROFESSION
export const ProfessionChip = styled(Chip, {
  shouldForwardProp: (prop) =>
    prop !== 'backgroundColorConfig' && prop !== 'colorConfig',
})<ProfessionStyleProps>(({ theme, backgroundColorConfig, colorConfig }) => ({
  maxWidth: '100%',

  backgroundColor: backgroundColorConfig,
  color: colorConfig,

  fontSize: '10px',
  fontWeight: 700,

  borderRadius: 9,
  flexShrink: 0,

  '& .MuiChip-label': {
    paddingLeft: 8,
    paddingRight: 8,
  },

  '& .MuiChip-icon': {
    color: colorConfig,
    fontSize: 14,
    marginLeft: 6,
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '12px',

    '& .MuiChip-icon': {
      fontSize: 16,
    },
  },
}));

// SPÉCIALITÉ
export const Specialty = styled(Typography)(({ theme }) => ({
  marginTop: 2,

  fontSize: '12px',
  lineHeight: 1.5,

  overflowWrap: 'anywhere',

  [theme.breakpoints.up('md')]: {
    marginTop: 4,
    fontSize: '14px',
    lineHeight: 1.6,
  },
}));
