import {
  styled,
  Box,
  Stack,
  TextField,
  Typography,
  Select,
} from '@mui/material';

/* =====================================================
   COLORS
===================================================== */

const COLORS = {
  background: '#F3F0E8',
  paper: '#FAF9F4',
  white: '#FFFFFF',
  green: '#72C889',
  greenDark: '#285C40',
  greenDeep: '#173D2B',
  text: '#202822',
  textSecondary: '#656C65',
  border: 'rgba(40, 70, 48, 0.12)',
  shadow: 'rgba(35, 55, 42, 0.13)',
};

/* =====================================================
   FORM CARD
===================================================== */

export const ContactFormCard = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  width: '100%',
  padding: theme.spacing(7),
  border: '1px solid rgba(255, 255, 255, 0.9)',
  borderRadius: '70px 25px 70px 25px',
  background:
    'linear-gradient(135deg, rgba(255,255,255,0.97), rgba(250,249,244,0.96))',
  boxShadow:
    '0 35px 100px rgba(35,55,42,0.13), inset 0 0 0 1px rgba(70,90,75,0.04)',
  transformStyle: 'preserve-3d',
  willChange: 'transform',

  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4),
    borderRadius: '35px 18px 35px 18px',
  },

  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2.5),
    borderRadius: '25px',
  },
}));

/* =====================================================
   FORM LAYOUT
===================================================== */

export const ContactFormLayout = styled(Stack)(({ theme }) => ({
  width: '100%',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

export const ContactNameEmailGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),

  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

export const ContactSelect = styled(Select)({
  width: '100%',
  minHeight: '58px',
  borderRadius: '16px',
  backgroundColor: 'rgba(255,255,255,0.72)',
  color: COLORS.text,
  fontSize: '14px',

  '& .MuiSelect-select': {
    minHeight: 'unset',
    padding: '17px 45px 17px 48px',
    display: 'flex',
    alignItems: 'center',
  },

  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.border,
  },

  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(40, 92, 64, 0.35)',
  },

  '&.Mui-focused': {
    backgroundColor: COLORS.white,
    boxShadow: '0 0 0 3px rgba(114, 200, 137, 0.12)',
  },

  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: COLORS.greenDark,
    borderWidth: '1px',
  },

  '& .MuiSelect-icon': {
    right: '15px',
    color: COLORS.greenDark,
  },
});

export const ContactMessageIcon = styled(Box)({
  position: 'absolute',
  zIndex: 2,
  top: '19px',
  left: '18px',
  display: 'flex',
  alignItems: 'center',
  color: COLORS.greenDark,
  pointerEvents: 'none',
});

export const ContactMessageField = styled(TextField)({
  width: '100%',

  '& .MuiOutlinedInput-root': {
    alignItems: 'flex-start',
    paddingLeft: '42px',
    paddingBottom: '28px',
    borderRadius: '16px',
    backgroundColor: 'rgba(255,255,255,0.72)',

    '& fieldset': {
      borderColor: COLORS.border,
    },

    '&:hover fieldset': {
      borderColor: 'rgba(40, 92, 64, 0.35)',
    },

    '&.Mui-focused': {
      backgroundColor: COLORS.white,
      boxShadow: '0 0 0 3px rgba(114, 200, 137, 0.12)',
    },

    '&.Mui-focused fieldset': {
      borderColor: COLORS.greenDark,
      borderWidth: '1px',
    },
  },

  '& .MuiInputBase-inputMultiline': {
    padding: '0',
    color: COLORS.text,
    fontSize: '14px',
    lineHeight: 1.7,

    '&::placeholder': {
      color: COLORS.textSecondary,
      opacity: 1,
    },
  },
});

export const ContactMessageCounter = styled(Typography)({
  position: 'absolute',
  right: '16px',
  bottom: '13px',
  color: COLORS.textSecondary,
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.02em',
  pointerEvents: 'none',
});

/* =====================================================
   PRIVACY
===================================================== */

export const ContactPrivacyContainer = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'flex-start',
  justifyContent: 'center',
  gap: theme.spacing(1.2),
  marginTop: theme.spacing(1),
  color: COLORS.greenDark,

  '& svg': {
    flexShrink: 0,
    marginTop: '2px',
  },
}));

export const ContactPrivacyText = styled(Typography)({
  maxWidth: '330px',
  color: COLORS.textSecondary,
  fontSize: '11px',
  lineHeight: 1.7,
});

export const ContactFieldWrapper = styled(Box)({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  width: '100%',
  minWidth: 0,
});

export const ContactFieldIcon = styled(Box)({
  position: 'absolute',
  zIndex: 2,
  top: '19px',
  left: '18px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: COLORS.greenDark,
  pointerEvents: 'none',
});
