import {
  Card,
  CardMedia,
  Stack,
  Button,
  styled,
  Typography,
  Paper,
} from '@mui/material';

interface CardBannerStyledProps {
  cardMedia: string;
}

// CONTENEUR PRINCIPAL
export const CardContainerStyled = styled(Card)(({ theme }) => ({
  width: '100%',
  minWidth: 0,
  borderRadius: '20px',
  overflow: 'hidden',

  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',

  transition: 'transform 0.3s ease, box-shadow 0.3s ease',

  [theme.breakpoints.up('md')]: {
    borderRadius: '25px',

    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 28px rgba(0,0,0,0.12)',
    },
  },
}));

// BANNIÈRE
export const CardBannerStyled = styled(CardMedia, {
  shouldForwardProp: (prop) => prop !== 'cardMedia',
})<CardBannerStyledProps>(({ theme, cardMedia }) => ({
  backgroundImage: `
    linear-gradient(
      0deg,
      rgba(5,25,38,0.85),
      rgba(5,25,38,0.15)
    ),
    url("${cardMedia}")
  `,

  height: 150,
  position: 'relative',

  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',

  [theme.breakpoints.up('md')]: {
    height: 180,
  },
}));

// CONTENU DE LA BANNIÈRE
export const CardBannerContentStyled = styled(Stack)(({ theme }) => ({
  width: '100%',
  height: '100%',
  boxSizing: 'border-box',

  padding: theme.spacing(2),

  alignItems: 'stretch',
  justifyContent: 'space-between',

  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(2.5),
  },
}));

// CONTENEUR DU BOUTON
export const CardBannerActionStyled = styled(Stack)({
  width: '100%',
  flexDirection: 'row',
  justifyContent: 'flex-end',
});

// BOUTON D'ACTION
export const CardBannerButtonStyled = styled(Button)(({ theme }) => ({
  backgroundColor: 'rgba(0, 0, 0, 0.6)',

  borderRadius: '25px',
  color: '#FFF',

  padding: '5px 10px',

  fontSize: '12px',
  letterSpacing: 1,
  textTransform: 'none',

  minWidth: 'auto',

  '&:hover': {
    backgroundColor: 'rgba(0,0,0,0.8)',
  },

  [theme.breakpoints.up('md')]: {
    padding: '5px 15px',
    fontSize: '14px',
    letterSpacing: 1.5,
  },
}));

// CONTENEUR DU TITRE
export const CardBannerTitleStyled = styled(Stack)(({ theme }) => ({
  alignSelf: 'flex-start',

  flexDirection: 'row',
  alignItems: 'center',

  gap: theme.spacing(1),

  [theme.breakpoints.up('md')]: {
    gap: theme.spacing(1.5),
  },
}));

// TEXTE DU TITRE
export const CardBannerTitleTextStyled = styled(Typography)(({ theme }) => ({
  color: '#FFF',
  fontWeight: 800,

  fontSize: '0.8rem',
  lineHeight: 1.2,

  [theme.breakpoints.up('md')]: {
    fontSize: '1.25rem',
  },
}));

// CONTENU DE LA CARTE
export const CardContentStyled = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),

  borderRadius: '18px',
  border: '1px solid #E8EBE4',

  backgroundColor: '#FFFFFF',

  margin: theme.spacing(1.5),

  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(2.5),
    borderRadius: '24px',
    margin: theme.spacing(2.5),
  },
}));
