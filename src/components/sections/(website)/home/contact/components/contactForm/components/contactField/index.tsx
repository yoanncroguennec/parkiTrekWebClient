'use client';

import { ChangeEvent, ReactNode } from 'react';

// STYLES
import { ContactTextField } from './ContactField.Styles';
import { InputAdornment } from '@mui/material';

/* =====================================================
   TYPES
===================================================== */

interface ContactFieldProps {
  className?: string;
  icon: ReactNode;
  name: 'name' | 'email' | 'organization';
  placeholder: string;
  value: string;
  type?: string;
  required?: boolean;

  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
}

export function ContactField({
  icon,
  name,
  placeholder,
  value,
  type = 'text',
  required = false,
  onChange,
}: ContactFieldProps) {
  return (
    <ContactTextField
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      fullWidth
      required={required}
      variant="standard"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">{icon}</InputAdornment>
          ),
        },
        htmlInput: {
          'aria-label': placeholder,
        },
      }}
    />
  );
}
