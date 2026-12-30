import { styled, TextField } from '@mui/material';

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

export const ContactTextField = styled(TextField)({
  width: '100%',

  '& .MuiOutlinedInput-root': {
    minHeight: '58px',
    paddingLeft: '42px',
    borderRadius: '16px',
    backgroundColor: 'rgba(255,255,255,0.72)',
    transition:
      'border-color 220ms ease, background-color 220ms ease, box-shadow 220ms ease',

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

  '& .MuiOutlinedInput-input': {
    padding: '17px 16px 17px 0',
    color: COLORS.text,
    fontSize: '14px',

    '&::placeholder': {
      color: COLORS.textSecondary,
      opacity: 1,
    },
  },

  '& .MuiFormHelperText-root': {
    marginInline: '4px',
  },
});
