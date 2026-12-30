'use client';

import { useRef } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
// DATA
import { SLIDES } from './data/cinematicJourney.data';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const contentRef = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const container = containerRef.current;
      const images = imagesRef.current;
      const contents = contentRef.current;

      if (!container) return;

      if (
        images.length !== SLIDES.length ||
        contents.length !== SLIDES.length
      ) {
        return;
      }

      /*
       * ==========================================
       * ÉTAT INITIAL
       * ==========================================
       */

      // Toutes les images sont cachées.
      gsap.set(images, {
        autoAlpha: 0,
      });

      // Tous les textes sont cachés.
      gsap.set(contents, {
        autoAlpha: 0,
      });

      // Première image visible.
      gsap.set(images[0], {
        autoAlpha: 1,
      });

      // Premier texte visible.
      gsap.set(contents[0], {
        autoAlpha: 1,
      });

      /*
       * ==========================================
       * TIMELINE
       * ==========================================
       */

      const tl = gsap.timeline({
        defaults: {
          ease: 'none',
        },

        scrollTrigger: {
          trigger: container,

          /*
           * La section commence son animation
           * lorsque son sommet arrive en haut
           * du viewport.
           */
          start: 'top top',

          /*
           * Une distance de viewport par transition.
           *
           * 5 slides = 4 transitions
           * => 4 × 100vh
           */
          end: () => `+=${(SLIDES.length - 1) * window.innerHeight}`,

          scrub: 1,

          pin: true,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          /*
           * Important si le parent possède
           * des éléments positionnés / transforms.
           */
          pinSpacing: true,
        },
      });

      /*
       * ==========================================
       * TRANSITIONS
       * ==========================================
       */

      for (let i = 1; i < SLIDES.length; i++) {
        const previousImage = images[i - 1];
        const currentImage = images[i];

        const previousContent = contents[i - 1];
        const currentContent = contents[i];

        /*
         * --------------------------
         * IMAGE
         * --------------------------
         *
         * ancienne image
         *       ↓
         * nouvelle image
         */

        tl.to(
          previousImage,
          {
            autoAlpha: 0,
            duration: 1,
          },
          `slide-${i}`,
        );

        tl.to(
          currentImage,
          {
            autoAlpha: 1,
            duration: 1,
          },
          '<',
        );

        /*
         * --------------------------
         * TEXTE
         * --------------------------
         *
         * Le texte change en même temps
         * que l'image.
         */

        tl.to(
          previousContent,
          {
            autoAlpha: 0,
            duration: 0.5,
          },
          '<',
        );

        tl.to(
          currentContent,
          {
            autoAlpha: 1,
            duration: 0.5,
          },
          '<',
        );
      }

      /*
       * ==========================================
       * REFRESH
       * ==========================================
       */

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    },
    {
      scope: containerRef,
    },
  );

  return (
    <>
      {/* ==========================================
          SECTION AVANT
          ========================================== */}

      <Stack
        sx={{
          width: '100%',
          height: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h1">TITRE 1</Typography>
      </Stack>

      {/* ==========================================
          CINEMATIC JOURNEY
          ========================================== */}

      <Box
        ref={containerRef}
        sx={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          backgroundColor: '#fff',
        }}
      >
        {/* ========================================
            IMAGES
            ======================================== */}

        {SLIDES.map((slide, index) => (
          <Box
            key={`image-${slide.title}`}
            component="picture"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
              zIndex: index + 1,
            }}
          >
            {/* Mobile */}
            <source media="(max-width: 899px)" srcSet={slide.imageCellular} />

            {/* Desktop */}
            <Box
              component="img"
              ref={(element: HTMLImageElement | null) => {
                if (element) {
                  imagesRef.current[index] = element;
                }
              }}
              src={slide.imageDesktop}
              alt={slide.title}
              draggable={false}
              sx={{
                position: 'absolute',
                inset: 0,

                width: '100%',
                height: '100%',

                objectFit: 'cover',

                /*
                 * La première image est visible
                 * avant même que GSAP démarre.
                 *
                 * Les autres sont masquées.
                 */
                opacity: index === 0 ? 1 : 0,
                visibility: index === 0 ? 'visible' : 'hidden',

                display: 'block',

                userSelect: 'none',
              }}
            />
          </Box>
        ))}

        {/* ========================================
            OVERLAY TEXTE
            ======================================== */}

        <Box
          sx={{
            position: 'absolute',
            inset: 0,

            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',

            pointerEvents: 'none',

            zIndex: 20,

            pb: {
              xs: 6,
              md: 10,
            },

            px: 2,
          }}
        >
          {SLIDES.map((slide, index) => (
            <Box
              key={`content-${slide.title}`}
              ref={(element: HTMLDivElement | null) => {
                if (element) {
                  contentRef.current[index] = element;
                }
              }}
              sx={{
                position: 'absolute',

                width: 'min(90%, 800px)',

                textAlign: 'center',

                opacity: index === 0 ? 1 : 0,
                visibility: index === 0 ? 'visible' : 'hidden',
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  color: 'white',

                  textShadow: '0 2px 10px rgba(0,0,0,0.5)',

                  fontSize: {
                    xs: '2rem',
                    md: '3rem',
                  },
                }}
              >
                {slide.title}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mt: 2,

                  color: 'white',

                  fontSize: {
                    xs: '1rem',
                    md: '1.2rem',
                  },

                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                }}
              >
                {slide.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ==========================================
          SECTION APRÈS
          ========================================== */}

      <Stack
        sx={{
          width: '100%',
          height: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h1">TITRE 2</Typography>
      </Stack>
    </>
  );
}
