import gsap from 'gsap';

/**
 * Anime la disparition des photos périphériques.
 *
 * @param section - Section dans laquelle rechercher les photos.
 */
export function animateGalleryPhotos(section: HTMLElement) {
  // Sélectionne uniquement les photos appartenant à cette section.
  const photos = section.querySelectorAll('.gallery-photo-cell');

  // Rend les photos transparentes et les réduit légèrement.
  return gsap.to(photos, {
    autoAlpha: 0,
    scale: 0.85,
    duration: 0.4,
    stagger: 0.025,
  });
}
