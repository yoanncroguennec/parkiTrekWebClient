'use client';

import { styled } from '@mui/material/styles';
import { Box, Button, Chip, Typography } from '@mui/material';

export const ProductCard = styled(Box)({
  background: '#191F1B',
  border: '1px solid rgba(255,255,255,.09)',
  borderRadius: 4,
  position: 'relative',
  overflow: 'hidden',
  transition: 'transform .45s ease, border-color .45s ease',

  '&:hover': {
    transform: 'translateY(-7px)',
    borderColor: 'rgba(168,200,138,.55)',
  },

  '&:hover .product-image': {
    transform: 'scale(1.055)',
  },
});

export const PurchaseChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'purchased',
})<{ purchased: boolean }>(({ purchased }) => ({
  position: 'absolute',
  top: 16,
  right: 16,
  zIndex: 10,

  height: 30,
  borderRadius: 30,
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: 0.8,

  color: purchased ? '#172019' : '#A8C88A',
  backgroundColor: purchased ? '#A8C88A' : '#263328',

  border: '1px solid #A8C88A',

  '& .MuiChip-icon': {
    color: 'inherit',
  },

  '&:hover': {
    backgroundColor: purchased ? '#BDD9A5' : '#354735',
  },
}));

export const ProductImage = styled(Box)(() => ({
  position: 'relative',
  width: '100%',
  height: 280,
  overflow: 'hidden',

  '& .product-image': {
    objectFit: 'cover',
  },
}));

export const ProductNumber = styled(Typography)({
  position: 'absolute',
  top: 17,
  left: 18,
  fontSize: 10,
  letterSpacing: 2,
  color: 'rgba(255,255,255,.55)',
  zIndex: 1,
});

export const ProductContent = styled(Box)({
  padding: 25,
});

export const ProductBrand = styled(Typography)({
  fontSize: 10,
  letterSpacing: 2,
  textTransform: 'uppercase',
  color: '#A8C88A',
  marginBottom: 10,
});

export const ProductTitle = styled(Typography)({
  fontSize: 24,
  fontWeight: 800,
  letterSpacing: '-.8px',
  color: '#F4F2EA',
  marginBottom: 12,
});

export const ProductDescription = styled(Typography)({
  minHeight: 65,
  fontSize: 13,
  lineHeight: 1.7,
  color: 'rgba(255,255,255,.58)',
});

export const ProductPurpose = styled(Box)({
  padding: '15px 0',
  marginTop: 16,
  borderTop: '1px solid rgba(255,255,255,.1)',
  borderBottom: '1px solid rgba(255,255,255,.1)',
});

export const SmallLabel = styled(Typography)({
  fontSize: 9,
  letterSpacing: 2,
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,.42)',
  marginBottom: 7,
});

export const PurposeText = styled(Typography)({
  fontSize: 13,
  lineHeight: 1.6,
  color: '#F4F2EA',
  fontWeight: 600,
});

export const UsageList = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 7,
  marginTop: 18,
});

export const UsageChip = styled(Chip)({
  height: 25,
  borderRadius: 3,
  background: 'rgba(168,200,138,.09)',
  color: '#B8D49D',
  fontSize: 10,
  border: '1px solid rgba(168,200,138,.15)',

  '& .MuiChip-label': {
    padding: '0 9px',
  },
});

export const ProductFooter = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  marginTop: 25,
});

export const ProductPrice = styled(Typography)({
  fontSize: 27,
  fontWeight: 850,
  letterSpacing: '-1px',
  color: '#F4F2EA',
});

export const PriceNote = styled(Typography)({
  fontSize: 9,
  color: 'rgba(255,255,255,.4)',
});

export const ProductButton = styled(Button)({
  minWidth: 0,
  borderRadius: 2,
  padding: '10px 15px',
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: 1,
  color: '#101512',
  background: '#A8C88A',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',

  '&:hover': {
    background: '#C2DCA9',
  },
});
