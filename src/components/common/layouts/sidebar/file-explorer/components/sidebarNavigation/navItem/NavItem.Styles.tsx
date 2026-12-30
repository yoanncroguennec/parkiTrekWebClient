import { styled } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';

interface NavigationItemProps {
  active?: boolean;
}

export const NavigationItem = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== 'active',
})<NavigationItemProps>(({ theme, active }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  gap: theme.spacing(1.5),

  width: '100%',
  minHeight: 44,
  padding: theme.spacing(1.25, 1.5),

  borderRadius: theme.spacing(1.5),
  textDecoration: 'none',
  textAlign: 'left',

  color: active ? '#a6d94a' : theme.palette.text.secondary,

  backgroundColor: active ? 'rgba(166, 217, 74, 0.10)' : 'transparent',

  transition: 'background-color 0.25s ease, color 0.25s ease',

  '&:hover': {
    color: '#a6d94a',
    backgroundColor: 'rgba(166, 217, 74, 0.08)',
  },

  '& svg': {
    flexShrink: 0,
    width: 19,
    height: 19,
    fontSize: 19,
  },

  '&:focus-visible': {
    outline: '2px solid #a6d94a',
    outlineOffset: 3,
  },
}));

export const NavigationItemLabel = styled('span')(({ theme }) => ({
  fontSize: '0.875rem',
  fontWeight: 500,
  lineHeight: 1.4,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  color: 'inherit',
}));
