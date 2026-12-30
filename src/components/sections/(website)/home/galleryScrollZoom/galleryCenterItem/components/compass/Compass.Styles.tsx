import { Box, alpha, styled } from '@mui/material';

export const GREEN = '#43D6A0';

export const GalleryOrbit = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: 265,
  height: 265,
  right: '-19%',
  top: '38%',
  transform: 'translateY(-50%)',
  zIndex: 0,
  pointerEvents: 'none',
  color: '#F4F2EC',
  opacity: 0.7,

  '& .compass-instrument': {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: `1px solid ${alpha('#F4F2EC', 0.38)}`,
    background: `
      radial-gradient(circle at 30% 20%,
        ${alpha('#fff', 0.12)},
        transparent 42%),
      radial-gradient(circle,
        ${alpha('#071E24', 0.12)},
        ${alpha('#071E24', 0.3)})
    `,
    boxShadow: `
      0 0 0 5px ${alpha('#071E24', 0.2)},
      0 0 0 6px ${alpha('#fff', 0.12)},
      inset 0 0 40px ${alpha('#000', 0.14)},
      0 20px 70px ${alpha('#000', 0.18)}
    `,
    backdropFilter: 'blur(5px)',
    WebkitBackdropFilter: 'blur(5px)',
  },

  '& .compass-bezel': {
    position: 'absolute',
    inset: 10,
    borderRadius: '50%',
    border: `1px solid ${alpha('#fff', 0.28)}`,
    boxShadow: `
      inset 0 0 0 1px ${alpha('#000', 0.12)},
      0 0 0 1px ${alpha('#fff', 0.06)}
    `,
  },

  '& .compass-degree-ring': {
    position: 'absolute',
    inset: 16,
    borderRadius: '50%',
    background: `
      repeating-conic-gradient(
        from 0deg,
        ${alpha('#F4F2EC', 0.85)} 0deg 0.25deg,
        transparent 0.25deg 1deg
      )
    `,
    maskImage: 'radial-gradient(circle, transparent 0 91%, #000 91.5% 100%)',
    WebkitMaskImage:
      'radial-gradient(circle, transparent 0 91%, #000 91.5% 100%)',
    willChange: 'transform',
  },

  '& .compass-major-ticks': {
    position: 'absolute',
    inset: 16,
    borderRadius: '50%',
    background: `
      repeating-conic-gradient(
        from 0deg,
        ${alpha('#F4F2EC', 0.9)} 0deg 0.7deg,
        transparent 0.7deg 10deg
      )
    `,
    maskImage: 'radial-gradient(circle, transparent 0 84%, #000 84.5% 100%)',
    WebkitMaskImage:
      'radial-gradient(circle, transparent 0 84%, #000 84.5% 100%)',
  },

  '& .compass-face': {
    position: 'absolute',
    inset: 32,
    borderRadius: '50%',
    border: `1px solid ${alpha('#fff', 0.24)}`,
    background: `
      radial-gradient(circle at 50% 35%,
        ${alpha('#fff', 0.07)},
        transparent 65%),
      ${alpha('#08282D', 0.2)}
    `,
    boxShadow: `
      inset 0 0 0 5px ${alpha('#fff', 0.025)},
      inset 0 0 30px ${alpha('#000', 0.14)}
    `,
  },

  '& .compass-rose-ring': {
    position: 'absolute',
    inset: 47,
    borderRadius: '50%',
    border: `1px solid ${alpha('#fff', 0.22)}`,
    background: `
      repeating-conic-gradient(
        from 0deg,
        ${alpha('#fff', 0.32)} 0deg 0.5deg,
        transparent 0.5deg 22.5deg
      )
    `,
    maskImage: 'radial-gradient(circle, transparent 0 94%, #000 94.5% 100%)',
    WebkitMaskImage:
      'radial-gradient(circle, transparent 0 94%, #000 94.5% 100%)',
  },

  '& .compass-center-ring': {
    position: 'absolute',
    inset: 60,
    borderRadius: '50%',
    border: `1px dashed ${alpha('#fff', 0.22)}`,
  },

  '& .compass-cardinal': {
    position: 'absolute',
    zIndex: 4,
    display: 'grid',
    placeItems: 'center',
    width: 24,
    height: 24,
    borderRadius: '50%',
    fontSize: 8,
    fontWeight: 700,
    letterSpacing: '0.13em',
    color: alpha('#F4F2EC', 0.9),
    textShadow: `0 2px 8px ${alpha('#000', 0.5)}`,
  },

  '& .compass-n': {
    top: 13,
    left: '50%',
    transform: 'translateX(-50%)',
    color: GREEN,
    border: `1px solid ${alpha(GREEN, 0.6)}`,
    background: alpha('#032b32', 0.85),
  },

  '& .compass-e': {
    right: 13,
    top: '50%',
    transform: 'translateY(-50%)',
  },

  '& .compass-s': {
    bottom: 13,
    left: '50%',
    transform: 'translateX(-50%)',
  },

  '& .compass-w': {
    left: 13,
    top: '50%',
    transform: 'translateY(-50%)',
  },

  '& .compass-intercardinal': {
    position: 'absolute',
    zIndex: 2,
    fontSize: 8,
    fontWeight: 500,
    letterSpacing: '0.08em',
    color: alpha('#F4F2EC', 0.55),
  },

  '& .compass-ne': {
    top: '19%',
    right: '19%',
  },

  '& .compass-se': {
    bottom: '19%',
    right: '19%',
  },

  '& .compass-sw': {
    bottom: '19%',
    left: '19%',
  },

  '& .compass-nw': {
    top: '19%',
    left: '19%',
  },

  '& .compass-needle': {
    position: 'absolute',
    zIndex: 5,
    inset: 0,
    transformOrigin: '50% 50%',
    willChange: 'transform',
  },

  '& .compass-needle-north': {
    position: 'absolute',
    top: '25%',
    left: '50%',
    width: 0,
    height: 0,
    transform: 'translateX(-50%)',
    borderLeft: '5px solid transparent',
    borderRight: '5px solid transparent',
    borderBottom: `43px solid ${GREEN}`,
    filter: `drop-shadow(0 0 8px ${alpha(GREEN, 0.22)})`,
  },

  '& .compass-needle-south': {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 0,
    height: 0,
    transform: 'translateX(-50%)',
    borderLeft: '4px solid transparent',
    borderRight: '4px solid transparent',
    borderTop: '38px solid rgba(244,242,236,.8)',
  },

  '& .compass-pivot': {
    position: 'absolute',
    zIndex: 6,
    top: '50%',
    left: '50%',
    width: 12,
    height: 12,
    transform: 'translate(-50%, -50%)',
    borderRadius: '50%',
    border: `2px solid ${alpha('#fff', 0.8)}`,
    background: `
      radial-gradient(circle at 35% 30%,
        #F4F2EC,
        #7F9A91 35%,
        #123B3D 72%)
    `,
    boxShadow: `0 0 18px ${alpha(GREEN, 0.24)}`,
  },

  '& .compass-index': {
    position: 'absolute',
    zIndex: 7,
    top: 4,
    left: '50%',
    width: 0,
    height: 0,
    transform: 'translateX(-50%)',
    borderLeft: '5px solid transparent',
    borderRight: '5px solid transparent',
    borderTop: `10px solid ${GREEN}`,
    filter: `drop-shadow(0 0 5px ${GREEN})`,
  },

  '& .compass-caption': {
    position: 'absolute',
    bottom: 45,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 5,
    whiteSpace: 'nowrap',
    fontSize: 5,
    fontWeight: 600,
    letterSpacing: '0.22em',
    color: alpha('#F4F2EC', 0.62),
  },

  '& .compass-caption-accent': {
    color: GREEN,
    fontSize: 6,
    letterSpacing: '0.3em',
  },

  [theme.breakpoints.up('md')]: {
    width: 500,
    height: 500,
    right: '7%',
    top: '50%',
    opacity: 0.96,

    '& .compass-face': {
      inset: 58,
    },

    '& .compass-rose-ring': {
      inset: 83,
    },

    '& .compass-center-ring': {
      inset: 105,
    },

    '& .compass-cardinal': {
      width: 32,
      height: 32,
      fontSize: 10,
    },

    '& .compass-n': {
      top: 22,
    },

    '& .compass-e': {
      right: 22,
    },

    '& .compass-s': {
      bottom: 22,
    },

    '& .compass-w': {
      left: 22,
    },

    '& .compass-needle-north': {
      borderLeftWidth: 10,
      borderRightWidth: 10,
      borderBottomWidth: 100,
    },

    '& .compass-needle-south': {
      borderLeftWidth: 8,
      borderRightWidth: 8,
      borderTopWidth: 88,
    },

    '& .compass-pivot': {
      width: 18,
      height: 18,
    },

    '& .compass-caption': {
      bottom: 82,
      fontSize: 7,
    },

    '& .compass-caption-accent': {
      fontSize: 8,
    },
  },

  '@media (prefers-reduced-motion: reduce)': {
    '& .compass-degree-ring': {
      willChange: 'auto',
    },
    '& .compass-needle': {
      willChange: 'auto',
    },
  },
}));
