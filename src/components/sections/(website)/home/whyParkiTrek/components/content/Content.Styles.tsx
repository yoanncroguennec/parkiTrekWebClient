import {
  styled,
  Box,
  Stack,
  Typography,
  TypographyProps,
  StackProps,
} from '@mui/material';

export const ContentRoot = styled(Stack)<StackProps>(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  [theme.breakpoints.up('md')]: {
    paddingTop: '0',
  },
}));

export const ContentBody = styled(Stack)<StackProps>(({ theme }) => ({
  width: '100%',
  paddingTop: '100px',
  [theme.breakpoints.up('md')]: {
    paddingTop: '40px',
  },
}));

export const FloatingQuote = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '12px',
  right: '4px',
  zIndex: 10,
  pointerEvents: 'none',
  animation: 'floatingQuote 4s ease-in-out infinite',
  '@keyframes floatingQuote': {
    '0%': {
      transform: 'translateY(0) rotate(4deg)',
    },

    '50%': {
      transform: 'translateY(14px) rotate(4deg)',
    },

    '100%': {
      transform: 'translateY(0) rotate(4deg)',
    },
  },
  [theme.breakpoints.up('md')]: {
    top: '10px',
    right: '10px',
  },
}));

export const FloatingQuoteText = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontWeight: 700,
    fontSize: '18px',
    lineHeight: 1.25,
    color: '#111',
    whiteSpace: 'nowrap',
    textAlign: 'right',
    [theme.breakpoints.up('md')]: {
      fontSize: '26px',
    },
  }),
);

export const LabelContainer = styled(Stack)<StackProps>({
  alignItems: 'center',
  flexDirection: 'row',
  gap: '12px',
  marginBottom: '18px',
});

export const LabelLine = styled(Box)({
  width: '35px',
  height: '3px',
  background: '#00a86b',
  transform: 'rotate(-4deg)',
  flexShrink: 0,
});

export const LabelText = styled(Typography)<TypographyProps>(({ theme }) => ({
  color: '#000',
  fontWeight: 900,
  fontSize: '9px',
  letterSpacing: '0.10em',
  [theme.breakpoints.up('md')]: {
    fontSize: '12px',
    letterSpacing: '0.14em',
  },
}));

export const ContentTitle = styled(Typography)<TypographyProps>(
  ({ theme }) => ({
    fontWeight: 900,
    fontSize: '38.4px',
    lineHeight: 0.95,
    letterSpacing: '-0.04em',
    marginBottom: '20px',
    [theme.breakpoints.up('md')]: {
      fontSize: '72px',
      lineHeight: 0.9,
      letterSpacing: '-0.055em',
      marginBottom: '28px',
    },
  }),
);

interface ContentParagraphProps {
  paragraphSpacing?: boolean;
}

export const ContentParagraph = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'paragraphSpacing',
})<ContentParagraphProps & TypographyProps>(({ theme, paragraphSpacing }) => ({
  maxWidth: '600px',
  fontSize: '14px',
  lineHeight: 1.65,
  color: '#555',

  ...(paragraphSpacing && {
    marginBottom: '16px',
  }),
  [theme.breakpoints.up('md')]: {
    fontSize: '17px',
    lineHeight: 1.75,

    ...(paragraphSpacing && {
      marginBottom: '20px',
    }),
  },
}));

export const HighlightedWord = styled('span')({
  fontWeight: 800,
  color: '#00a86b',
});
