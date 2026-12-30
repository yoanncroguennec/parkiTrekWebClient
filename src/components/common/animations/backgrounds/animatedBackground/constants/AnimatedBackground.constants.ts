/* =========================================================
   WAVE MASK - DESKTOP
========================================================= */

const WAVE_MASK_DESKTOP_SVG = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 1000"
    preserveAspectRatio="none"
  >
    <path
      fill="white"
      d="
        M 0 95

        C 40 55, 80 55, 125 95
        C 170 135, 210 135, 250 95

        C 290 55, 330 55, 375 95
        C 420 135, 460 135, 500 95

        C 540 55, 580 55, 625 95
        C 670 135, 710 135, 750 95

        C 790 55, 830 55, 875 95
        C 920 135, 960 135, 1000 95

        L 1000 1000
        L 0 1000
        Z
      "
    />
  </svg>
`;

/* =========================================================
   WAVE MASK - MOBILE
========================================================= */

const WAVE_MASK_MOBILE_SVG = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 1000"
    preserveAspectRatio="none"
  >
    <path
      fill="white"
      d="
        M 0 95

        C 40 80, 80 80, 125 95
        C 170 110, 210 110, 250 95

        C 290 80, 330 80, 375 95
        C 420 110, 460 110, 500 95

        C 540 80, 580 80, 625 95
        C 670 110, 710 110, 750 95

        C 790 80, 830 80, 875 95
        C 920 110, 960 110, 1000 95

        L 1000 1000
        L 0 1000
        Z
      "
    />
  </svg>
`;

/* =========================================================
   MASK URLS
========================================================= */

export const BACKGROUND_WAVE_MASK_DESKTOP = `
  url("data:image/svg+xml,${encodeURIComponent(WAVE_MASK_DESKTOP_SVG)}")
`;

export const BACKGROUND_WAVE_MASK_MOBILE = `
  url("data:image/svg+xml,${encodeURIComponent(WAVE_MASK_MOBILE_SVG)}")
`;

/* =========================================================
   BACKGROUND GRADIENT - LAYER 1
========================================================= */

export const BACKGROUND_GRADIENT = `
  radial-gradient(
    circle at 20% 20%,
    rgba(255, 120, 190, 0.85) 0%,
    rgba(255, 120, 190, 0) 45%
  ),
  radial-gradient(
    circle at 80% 80%,
    rgba(170, 80, 255, 0.75) 0%,
    rgba(170, 80, 255, 0) 45%
  ),
  linear-gradient(
    135deg,
    #ff5ca8 0%,
    #e83e91 45%,
    #8f3dff 100%
  )
`;

/* =========================================================
   BACKGROUND GRADIENT - LAYER 2
========================================================= */

export const BACKGROUND_GRADIENT_ANIMATED = `
  radial-gradient(
    circle at 18% 18%,
    rgba(255, 255, 255, 0.95) 0%,
    rgba(255, 255, 255, 0.4) 20%,
    transparent 42%
  ),
  radial-gradient(
    circle at 82% 78%,
    rgba(185, 100, 255, 0.65) 0%,
    transparent 45%
  ),
  radial-gradient(
    circle at 20% 75%,
    rgba(255, 125, 195, 0.65) 0%,
    transparent 42%
  ),
  linear-gradient(
    135deg,
    #ffffff 0%,
    #ffe5f2 30%,
    #ffb3d8 55%,
    #d89aff 78%,
    #9c63ff 100%
  )
`;
