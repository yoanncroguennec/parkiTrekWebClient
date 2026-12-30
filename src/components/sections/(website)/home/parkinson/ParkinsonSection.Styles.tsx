import {
  styled,
  Box,
  Typography,
  Button,
  TypographyProps,
} from '@mui/material';

export const ParkinsonContainer = styled(Box)(({ theme }) => ({
  background: '#101311',

  position: 'relative',
  width: '100%',
  overflow: 'hidden',
  [theme.breakpoints.up('md')]: {},
}));

export const BlackPaper = styled(Box)(() => ({
  position: 'relative',
  padding: '100px clamp(25px, 7vw, 110px)',
  background:
    'radial-gradient(circle at 20% 40%, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px), #090c0a',

  backgroundSize: '8px 8px',

  color: '#FFF',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-25px',
    left: 0,
    width: '100%',
    height: '45px',
    background: '#090c0a',
    clipPath:
      'polygon(0 50%, 8% 42%, 16% 57%, 24% 38%, 33% 58%, 42% 40%, 51% 56%, 60% 41%, 69% 59%, 78% 40%, 87% 56%, 94% 41%, 100% 52%, 100% 0, 0 0)',
  },
}));

export const ParkinsonInner = styled(Box)(() => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: '0.95fr 1.05fr',
  alignItems: 'center',
  maxWidth: '1550px',
  minHeight: '620px',
  margin: 'auto',
  gap: 'clamp(45px, 7vw, 120px)',
}));

export const ParkinsonImage = styled(Box)(() => ({
  position: 'relative',
  height: '560px',
  overflow: 'hidden',
}));

export const EyeOverlay = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  background:
    'radial-gradient(ellipse at 55% 48%, transparent 0 20%, rgba(0, 0, 0, 0.5) 75%)',
}));

export const ImageNumber = styled(Box)(() => ({
  position: 'absolute',
  left: '25px',
  bottom: '25px',
  fontFamily: 'Impact, sans-serif',
  fontSize: '70px',
  color: 'rgba(255, 255, 255, 0.3)',
}));

export const ParkinsonHeading = styled(Box)(() => ({
  position: 'relative',
  zIndex: 3,
}));

export const Eyebrow = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '18px',
  color: '#222',
  fontSize: '11px',
  fontWeight: '900',
  letterSpacing: '0.14em',
}));

export const EyebrowLine = styled(Box)(() => ({
  display: 'block',
  width: '35px',
  height: '3px',
  background: '#00a86b',
  transform: 'rotate(-4deg)',
}));

export const EyebrowLight = styled(Typography)(() => ({
  color: 'rgba(255, 255, 255, 0.7)',
}));

export const TitleWhite = styled(Typography)<TypographyProps>(() => ({
  color: '#FFF',
  fontSize: 'clamp(50px, 6.4vw, 105px)',
}));

export const BrushWhite = styled(Box)(() => ({
  background: '#00a86b',
}));

export const Message = styled(Box)(() => ({
  maxWidth: '650px',
  margin: '35px 0',
}));

export const MessageP = styled(Box)(() => ({
  marginBottom: '20px',
  color: 'rgba(255, 255, 255, 0.76)',
  fontSize: 'clamp(16px, 1.3vw, 20px)',
  lineHeight: '1.55',
}));

export const ButtonGreen = styled(Button)(() => ({
  background: '#00a86b !important',
  color: '#07120e !important',
}));

export const SideNote = styled(Box)(() => ({
  position: 'absolute',
  right: '-2%',
  bottom: '-10%',

  width: '230px',
  padding: '28px',

  color: '#111',
  background: '#f4f1e7',

  transform: 'rotate(4deg)',

  clipPath:
    'polygon(2% 3%, 20% 0, 40% 4%, 62% 1%, 82% 5%, 98% 2%, 96% 25%, 100% 48%, 96% 73%, 99% 96%, 77% 93%, 56% 97%, 35% 94%, 15% 98%, 1% 95%, 4% 74%, 0 52%, 4% 30%)',

  filter: 'drop-shadow(10px 15px 20px rgba(0, 0, 0, 0.3))',
}));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));

// export const ParkinsonContainer = styled(Box)(() => ({

//   [theme.breakpoints.up("md")]: {},
// }));
