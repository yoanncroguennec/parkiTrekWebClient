import { Link } from '@/i18n/navigation';
import { Button } from '@mui/material';
import React from 'react';
import { MdArrowBack } from 'react-icons/md';

interface BackButtonProps {
  href: string;
  textBackButton: string;
}

export default function BackButton({ href, textBackButton }: BackButtonProps) {
  return (
    <Button
      component={Link}
      href={href}
      startIcon={<MdArrowBack />}
      variant="outlined"
      sx={{ fontSize: '14px', fontWeight: 'bold' }}
    >
      {textBackButton}
    </Button>
  );
}
