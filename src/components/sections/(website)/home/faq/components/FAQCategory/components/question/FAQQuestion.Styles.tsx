import {
  styled,
  Box,
  Typography,
  Accordion,
  AccordionDetails,
  AccordionSummary,
} from '@mui/material';

export const FAQQuestionAccordion = styled(Accordion)(() => ({
  background: 'transparent',
  '&::before': {
    display: 'none',
  },
}));

export const FAQQuestionSummary = styled(AccordionSummary)(({ theme }) => ({
  paddingLeft: 0,
  paddingRight: 0,
  paddingTop: theme.spacing(2.4),
  paddingBottom: theme.spacing(2.4),
  minHeight: 'auto !important',
  '& .MuiAccordionSummary-content': {
    margin: '0 !important',
  },
  '& .MuiAccordionSummary-expandIconWrapper': {
    transform: 'none !important',
  },
  [theme.breakpoints.up('md')]: {
    paddingTop: theme.spacing(2.8),
    paddingBottom: theme.spacing(2.8),
  },
}));

export const FAQQuestionHeader = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '40px minmax(0, 1fr)',
  alignItems: 'center',
  width: '100%',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '70px minmax(0, 1fr)',
  },
}));

export const FAQQuestionNumber = styled(Typography)(() => ({
  fontSize: '0.65rem',
  fontWeight: 800,
  letterSpacing: '0.12em',
  opacity: 0.28,
}));

export const FAQQuestionText = styled(Typography)(({ theme }) => ({
  fontSize: '1rem',
  fontWeight: 600,
  lineHeight: 1.2,
  letterSpacing: '-0.025em',
  paddingRight: theme.spacing(3),
  color: '#000',
  transition: 'opacity 0.3s ease',
  [theme.breakpoints.up('sm')]: {
    fontSize: '1.15rem',
  },
  [theme.breakpoints.up('md')]: {
    fontSize: '1.35rem',
  },
}));

export const FAQQuestionIcon = styled(Box)(({ theme }) => ({
  width: 40,
  height: 40,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(0,0,0,0.2)',
  borderRadius: '50%',
  color: '#111',
  flexShrink: 0,
  willChange: 'transform',
  '& svg': {
    fontSize: 19,
  },
  [theme.breakpoints.up('md')]: {
    width: 46,
    height: 46,
    '& svg': {
      fontSize: 21,
    },
  },
}));

export const FAQQuestionLineContainer = styled(Box)(() => ({
  position: 'relative',
  height: 1,
  overflow: 'hidden',
  background: 'rgba(0,0,0,0.08)',
}));

export const FAQQuestionLine = styled(Box)(() => ({
  position: 'absolute',
  inset: 0,
  background: '#111',
  transform: 'scaleX(0)',
  transformOrigin: 'left center',
}));

export const FAQQuestionDetails = styled(AccordionDetails)(({ theme }) => ({
  paddingLeft: 40,
  paddingRight: 40,
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(4),
  [theme.breakpoints.up('md')]: {
    paddingLeft: 70,
    paddingRight: 70,
  },
}));

export const FAQQuestionAnswerWrapper = styled(Box)(() => ({
  maxWidth: 760,
  opacity: 0,
  willChange: 'transform, opacity',
}));

export const FAQQuestionAnswerText = styled(Typography)(({ theme }) => ({
  fontSize: '0.92rem',
  lineHeight: 1.85,
  color: 'rgba(0,0,0,0.58)',
  [theme.breakpoints.up('md')]: {
    fontSize: '1rem',
  },
}));
