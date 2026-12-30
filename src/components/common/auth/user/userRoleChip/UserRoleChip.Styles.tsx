import { Chip, styled } from '@mui/material';

interface RoleChipProps {
  colorConfig: string;
  backgroundConfig: string;
}

export const RoleChip = styled(Chip, {
  shouldForwardProp: (prop) =>
    prop !== 'colorConfig' && prop !== 'backgroundConfig',
})<RoleChipProps>(({ theme, colorConfig, backgroundConfig }) => ({
  width: 'fit-content',

  backgroundColor: backgroundConfig,
  color: colorConfig,

  fontSize: '14px',
  fontWeight: 'bold',

  borderRadius: '20px',
  margin: '6px 0',
  padding: '7px',

  '& .MuiChip-icon': {
    color: 'white',
    fontSize: '14px',
    marginLeft: '8px',
  },

  '& .MuiChip-label': {
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '17px',
    margin: '10px 0',
    padding: '10px',

    '& .MuiChip-icon': {
      fontSize: '16px',
    },
  },
}));
