import gsap from 'gsap';

/**
 * Anime l'agrandissement du conteneur central.
 *
 * @param image - Conteneur HTML à agrandir.
 */
export function animateGalleryZoom(image: HTMLElement) {
  return gsap.to(image, {
    // Dimensions finales de la fenêtre.
    width: () => window.innerWidth,
    height: () => window.innerHeight,

    // Positionne le conteneur au centre.
    left: '50%',
    top: '50%',

    // Corrige sa position pour le centrer.
    xPercent: -50,
    yPercent: -50,

    // Supprime les coins arrondis.
    borderRadius: 0,

    // Progression linéaire.
    ease: 'none',
  });
}
