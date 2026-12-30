import { Box, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { IMPACT_SECTION_STYLES } from './constants/ImpactSection.constants';

const { colors, glassBackground, glassShadow } = IMPACT_SECTION_STYLES;

export const ImpactSectionRoot = styled(Stack)(() => ({
  alignItems: 'center',
  justifyContent: 'center',
  margin: '56px',
  width: '80%',
}));

export const ImpactSectionHeader = styled(Stack)(() => ({
  alignItems: 'center',
  justifyContent: 'center',
}));

export const ImpactSectionHeading = styled(Typography)(() => ({
  color: colors.primary,
  fontWeight: 900,
}));

export const ImpactCard = styled(Stack)(() => ({
  alignItems: 'center',
  padding: 24,
  border: '1px solid rgba(255,255,255,.35)',
  borderRadius: 32,
  backdropFilter: 'blur(30px) saturate(180%)',
  background: glassBackground,
  boxShadow: glassShadow,
  opacity: 0.9,
}));

export const ImpactCardTitle = styled(Typography)(() => ({
  color: colors.white,
  textTransform: 'uppercase',
}));

export const ImpactStatsContainer = styled(Stack)(() => ({
  alignItems: 'stretch',
  justifyContent: 'center',
  flexDirection: 'row',
  gap: 16,
}));

export const ImpactStat = styled(Stack)(() => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: 6,
  margin: 0,
  textAlign: 'center',
}));

export const ImpactStatIcon = styled(Stack)(() => ({
  width: 48,
  height: 48,
  minWidth: 48,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0,
  borderRadius: '50%',
  background: 'rgba(255,255,255,.5)',
  boxSizing: 'border-box',
  flexShrink: 0,
}));

export const ImpactStatValue = styled(Typography)(() => ({
  color: colors.white,
  lineHeight: 1.2,
  textAlign: 'center',
  whiteSpace: 'nowrap',
}));

export const ImpactStatLabel = styled(Typography)(() => ({
  color: colors.white,
  lineHeight: 1.2,
  textAlign: 'center',
  whiteSpace: 'nowrap',
}));

export const ImpactStatDivider = styled(Box)(() => ({
  width: 1,
  minWidth: 1,
  height: 50,
  alignSelf: 'center',
  backgroundColor: 'rgba(255,255,255,.3)',
}));
