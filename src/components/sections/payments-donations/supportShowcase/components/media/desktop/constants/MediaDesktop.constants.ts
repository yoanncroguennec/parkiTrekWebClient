/* =========================================================
   MEDIA
========================================================= */

export const MEDIA_DESKTOP_VIDEO =
  '/assets/videos/Summiting the Matterhorn with an FPV Drone.mp4';

/* =========================================================
   ORGANIC MASK
========================================================= */

const ORGANIC_MASK_SVG = `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1000 1000"
  >
    <path
      fill="white"
      d="
        M500 0
        A500 500 0 1 1 600 800
        A250 250 0 1 0 500 500
        A250 250 0 1 1 200 0
        Z
      "
    />
  </svg>
`;

export const MEDIA_DESKTOP_MASK = `
  url("data:image/svg+xml,${encodeURIComponent(ORGANIC_MASK_SVG)}")
`;
