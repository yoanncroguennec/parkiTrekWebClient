import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
  styled,
  type ButtonProps,
} from '@mui/material';

// LISTE DES ÉVÉNEMENTS
export const EventsList = styled(Stack)(({ theme }) => ({
  width: '100%',
  gap: 0,

  '& .MuiDivider-root': {
    borderColor: '#EDF0E9',
  },

  [theme.breakpoints.up('md')]: {
    width: '100%',
  },
}));

// CONTENEUR D'UN ÉVÉNEMENT
export const EventItem = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(2),

  gap: theme.spacing(1.25),

  transition: 'background-color 0.2s ease',

  '&:hover': {
    backgroundColor: '#F8FAF9',
  },

  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(2.5),
    gap: theme.spacing(1.5),
  },
}));

// EN-TÊTE
export const EventHeader = styled(Stack)(({ theme }) => ({
  width: '100%',

  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',

  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

// BADGE CATÉGORIE
interface EventCategoryChipProps {
  categoryColor: string;
  categoryBackground: string;
}

export const EventCategoryChip = styled(Chip, {
  shouldForwardProp: (prop) =>
    prop !== 'categoryColor' && prop !== 'categoryBackground',
})<EventCategoryChipProps>(({ categoryColor, categoryBackground }) => ({
  maxWidth: '100%',

  backgroundColor: categoryBackground,
  color: categoryColor,

  fontSize: '11px',
  fontWeight: 700,

  borderRadius: '8px',

  '& .MuiChip-label': {
    paddingLeft: 9,
    paddingRight: 9,
  },

  '@media (min-width: 900px)': {
    fontSize: '12px',
  },
}));

// BADGE ÉVÉNEMENT À DÉCOUVRIR
export const FeaturedChip = styled(Chip)(({ theme }) => ({
  maxWidth: '100%',

  backgroundColor: '#FFF0F0',
  color: '#D65A5A',

  fontSize: '10px',
  fontWeight: 700,

  borderRadius: '8px',

  '& .MuiChip-icon': {
    color: '#D65A5A',
    marginLeft: 6,
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '11px',
  },
}));

// TITRE
export const EventTitle = styled(Typography)(({ theme }) => ({
  fontSize: '15px',
  fontWeight: 800,
  lineHeight: 1.4,

  overflowWrap: 'anywhere',

  color: theme.palette.text.primary,

  [theme.breakpoints.up('md')]: {
    fontSize: '17px',
  },
}));

// DESCRIPTION
export const EventDescription = styled(Typography)(({ theme }) => ({
  fontSize: '12px',
  lineHeight: 1.6,

  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',

  overflow: 'hidden',

  [theme.breakpoints.up('md')]: {
    fontSize: '13px',
    lineHeight: 1.7,
  },
}));

// INFORMATIONS DE L'ÉVÉNEMENT
export const EventInfo = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(1),

  width: '100%',
}));

// LIGNE D'INFORMATION
export const EventInfoItem = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',

  gap: theme.spacing(1),

  minWidth: 0,

  color: '#16836F',

  '& svg': {
    fontSize: 17,
    flexShrink: 0,
  },

  [theme.breakpoints.up('md')]: {
    '& svg': {
      fontSize: 18,
    },
  },
}));

// TEXTE DES INFORMATIONS
export const EventInfoText = styled(Typography)(({ theme }) => ({
  minWidth: 0,

  fontSize: '11px',
  lineHeight: 1.5,

  overflowWrap: 'anywhere',

  [theme.breakpoints.up('md')]: {
    fontSize: '12px',
  },
}));

// PIED DE L'ÉVÉNEMENT
export const EventFooter = styled(Stack)(({ theme }) => ({
  width: '100%',

  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',

  flexWrap: 'wrap',
  gap: theme.spacing(1),
}));

// PARTICIPANTS
export const EventParticipants = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',

  gap: theme.spacing(0.75),

  minWidth: 0,

  color: '#16836F',

  '& svg': {
    fontSize: 17,
    flexShrink: 0,
  },
}));

// PRIX
export const EventPrice = styled(Typography)(({ theme }) => ({
  color: '#16836F',

  fontSize: '12px',
  fontWeight: 800,

  [theme.breakpoints.up('md')]: {
    fontSize: '13px',
  },
}));

// BOUTON DÉCOUVRIR
export const EventActionButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(0.5),

  minHeight: 38,

  padding: theme.spacing(0.75, 1.5),

  borderRadius: '10px',
  borderColor: '#16836F',

  color: '#16836F',

  fontSize: '12px',
  fontWeight: 700,

  textTransform: 'none',

  '&:hover': {
    backgroundColor: '#E5F3EE',
    borderColor: '#16836F',
  },

  [theme.breakpoints.up('md')]: {
    minHeight: 42,
    borderRadius: '12px',
    fontSize: '13px',
  },
}));

// FOOTER GLOBAL
export const EventsFooter = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5),

  backgroundColor: '#F8FAF9',

  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(2.5),
  },
}));

// LIEN TOUS LES ÉVÉNEMENTS
export const AllEventsButton = styled(Button)<ButtonProps>(({ theme }) => ({
  width: '100%',
  color: '#16836F',

  fontSize: '13px',
  fontWeight: 800,

  textTransform: 'none',

  '&:hover': {
    color: '#106A59',
    backgroundColor: 'transparent',
  },

  [theme.breakpoints.up('md')]: {
    fontSize: '14px',
  },
}));
