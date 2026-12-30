import {
  Avatar,
  Button,
  IconButton,
  Stack,
  Typography,
  styled,
} from '@mui/material';

import { Link } from '@/i18n/navigation';

const bgProfil = '/assets/imgs/(private)/dashboard/profil/bgProfil.jpg';

// SECTION PRINCIPALE
export const HeroSection = styled(Stack)({
  position: 'relative',
  width: '100%',
  justifyContent: 'flex-end',

  backgroundImage: `
    linear-gradient(
      90deg,
      rgba(5, 25, 38, 0.88) 0%,
      rgba(5, 25, 38, 0.55) 50%,
      rgba(5, 25, 38, 0.10) 100%
    ),
    url("${bgProfil}")
  `,

  backgroundSize: 'cover',
  backgroundPosition: 'center',
});

// CONTENEUR DÉCONNEXION
export const LogoutContainer = styled(Stack)(({ theme }) => ({
  alignSelf: 'flex-end',
  margin: theme.spacing(2),

  [theme.breakpoints.up('md')]: {
    margin: theme.spacing(2, 6, 0, 0),
  },
}));

// CONTENU PRINCIPAL
export const Content = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'flex-start',

  width: '100%',
  padding: theme.spacing(2),
  gap: theme.spacing(2),

  [theme.breakpoints.up('md')]: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: theme.spacing(2, 6),
    gap: theme.spacing(3),
  },
}));

// INFORMATIONS UTILISATEUR
export const UserInfo = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: theme.spacing(1.5),
  minWidth: 0,

  [theme.breakpoints.up('md')]: {
    alignItems: 'center',
    gap: theme.spacing(2),
  },
}));

// CONTENEUR AVATAR
export const UserAvatarContainer = styled(Stack)({
  position: 'relative',
  width: 75,
  height: 75,
  flexShrink: 0,

  '@media (min-width: 900px)': {
    width: 125,
    height: 125,
  },
});

// AVATAR
export const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: '100%',
  height: '100%',

  backgroundColor: '#D8E6D2',
  color: '#254B34',

  fontSize: 24,
  fontWeight: 800,

  border: '4px solid rgba(255,255,255,0.2)',

  [theme.breakpoints.up('md')]: {
    fontSize: 34,
  },
}));

export const AvatarEditLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  position: 'absolute',
  bottom: 2,
  right: 2,
  zIndex: 1,
  textDecoration: 'none',
  [theme.breakpoints.up('md')]: {
    display: 'none',
  },
}));

// BOUTON ÉDITION AVATAR
export const AvatarEditButton = styled(IconButton)({
  width: 25,
  height: 25,

  backgroundColor: '#16836F',
  color: '#FFF',

  border: '3px solid #FFF',

  '&:hover': {
    backgroundColor: '#106A59',
  },
});

// INFORMATIONS TEXTUELLES
export const UserDetails = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(0.75),
  minWidth: 0,
}));

// TITRE
export const HeroTitle = styled(Typography)(({ theme }) => ({
  color: '#FFF',
  fontSize: 23,
  fontWeight: 800,
  letterSpacing: '-1px',

  [theme.breakpoints.up('md')]: {
    fontSize: 34,
  },
}));

// DESCRIPTION
export const HeroDescription = styled(Typography)(({ theme }) => ({
  color: '#FFF',
  fontSize: 13,

  [theme.breakpoints.up('md')]: {
    fontSize: 16,
  },
}));

// ACTIONS
export const Actions = styled(Stack)(({ theme }) => ({
  display: 'none',
  gap: theme.spacing(2),
  flexShrink: 0,

  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

// BOUTON MODIFIER
export const EditButton = styled(Button)({
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  borderRadius: 25,
  color: '#FFF',
  padding: '15px',

  '&:hover': {
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
});

// BOUTON SUPPRIMER
export const DeleteButton = styled(Button)({
  backgroundColor: 'rgba(252, 4, 4, 0.8)',
  borderRadius: 25,
  color: '#FFF',
  padding: '15px',

  '&:hover': {
    backgroundColor: 'rgba(252, 4, 4, 1)',
  },
});

// LIENS DES BOUTONS
export const ActionLink = styled(Link)({
  color: '#FFF',
  textDecoration: 'none',

  '&:hover': {
    textDecoration: 'none',
  },
});
