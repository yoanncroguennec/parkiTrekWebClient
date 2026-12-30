import React from 'react'

export default function Index() {
  return (
    <div>
      
    </div>
  )
}


// 'use client';

// import { useRef } from 'react';
// import { ReactLenis } from 'lenis/react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
// import { useGSAP } from '@gsap/react';

// // CONSTANTS
// import {
//   INTRO_HEADERS,
//   INTRO_PARAGRAPHS,
//   PINNED_HEIGHT_MULTIPLIER,
// } from './constants/MyStoryClient.constants';

// // STYLES
// import {
//   StoryRoot,
//   StoryHero,
//   TopPanel,
//   BottomPanel,
//   HandContainer,
//   Hand,
//   HandImage,
//   IntroContainer,
//   IntroTitle,
//   IntroCopy,
//   IntroParagraph,
// } from './MyStoryClient.Styles';

// gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// /* =========================================================
//    COMPONENT
// ========================================================= */

// export default function MyStoryClient() {
//   /* =========================================================
//      REFS
//   ========================================================= */

//   const containerRef = useRef<HTMLDivElement | null>(null);

//   const stickyRef = useRef<HTMLElement | null>(null);

//   const handContainerRef = useRef<HTMLDivElement | null>(null);

//   const handRef = useRef<HTMLDivElement | null>(null);

//   const handImageRef = useRef<HTMLImageElement | null>(null);

//   const introRef = useRef<HTMLDivElement | null>(null);

//   const headingRef = useRef<HTMLHeadingElement | null>(null);

//   const introCopyRef = useRef<HTMLDivElement | null>(null);

//   const topPanelRef = useRef<HTMLDivElement | null>(null);

//   const bottomPanelRef = useRef<HTMLDivElement | null>(null);

//   /* =========================================================
//      GSAP
//   ========================================================= */

//   useGSAP(
//     () => {
//       /* =====================================================
//          1. ÉTATS
//       ===================================================== */

//       let currentCycle = -1;
//       let imageRevealed = false;
//       let autoCompleted = false;
//       let panelsOpened = false;

//       /* =====================================================
//          2. HELPER GSAP.SET
//       ===================================================== */

//       const set = (element: HTMLElement | null, properties: gsap.TweenVars) => {
//         if (!element) return;

//         gsap.set(element, properties);
//       };

//       /* =====================================================
//          3. ÉTAT INITIAL DES PANNEAUX
//       ===================================================== */

//       gsap.set(topPanelRef.current, {
//         yPercent: -100,
//       });

//       gsap.set(bottomPanelRef.current, {
//         yPercent: 100,
//       });

//       /* =====================================================
//          4. PARAGRAPHE ACTIF
//       ===================================================== */

//       const animateParagraph = (index: number) => {
//         if (!introCopyRef.current) return;

//         const paragraphs =
//           introCopyRef.current.querySelectorAll<HTMLElement>('p');

//         // Arrête les animations précédentes
//         gsap.killTweensOf(paragraphs);

//         // Masque tous les paragraphes
//         gsap.set(paragraphs, {
//           opacity: 0,
//           x: 20,
//         });

//         // Récupère le paragraphe actif
//         const activeParagraph = paragraphs[index];

//         if (!activeParagraph) return;

//         // Animation d'apparition
//         gsap.to(activeParagraph, {
//           opacity: 1,
//           x: 0,
//           duration: 0.5,
//           ease: 'power2.out',
//         });
//       };

//       /* =====================================================
//          5. TITRE + PARAGRAPHE
//       ===================================================== */

//       const updateHeader = () => {
//         if (!headingRef.current) return;

//         const index = Math.min(
//           Math.max(currentCycle, 0),
//           INTRO_HEADERS.length - 1,
//         );

//         // Actualise le titre
//         headingRef.current.innerHTML = INTRO_HEADERS[index];

//         // Actualise le paragraphe
//         animateParagraph(index);
//       };

//       /* =====================================================
//          6. AFFICHER L'IMAGE
//       ===================================================== */

//       const revealImageAndText = () => {
//         if (imageRevealed) return;

//         if (handImageRef.current) {
//           gsap.to(handImageRef.current, {
//             opacity: 1,
//             duration: 0.3,
//             overwrite: true,
//           });
//         }

//         imageRevealed = true;
//       };

//       /* =====================================================
//          7. MASQUER L'IMAGE
//       ===================================================== */

//       const hideImageAndText = () => {
//         if (!imageRevealed) return;

//         if (handImageRef.current) {
//           gsap.to(handImageRef.current, {
//             opacity: 0,
//             duration: 0.3,
//             overwrite: true,
//           });
//         }

//         imageRevealed = false;
//       };

//       /* =====================================================
//          8. INTRO
//          0/8 → 5/8 : texte visible
//          5/8 → 6/8 : disparition progressive
//          Après 6/8 : texte invisible
//       ===================================================== */

//       const updateIntro = (progress: number) => {
//         if (progress <= 6 / 8) {
//           // Progression de disparition
//           const fadeProgress = Math.min(
//             1,
//             Math.max(0, (progress - 5 / 8) / (1 / 8)),
//           );

//           // Hauteur de la main
//           const height = gsap.utils.interpolate(52.75, 100, fadeProgress);

//           // Opacité du texte
//           const textOpacity = gsap.utils.interpolate(1, 0, fadeProgress);

//           // Mise à jour de la main
//           set(handRef.current, {
//             height: `${height}%`,
//           });

//           // Le conteneur intro reste visible
//           set(introRef.current, {
//             opacity: 1,
//           });

//           // Mise à jour du titre
//           set(headingRef.current, {
//             opacity: textOpacity,
//           });

//           // Mise à jour des paragraphes
//           if (introCopyRef.current) {
//             const paragraphs =
//               introCopyRef.current.querySelectorAll<HTMLElement>('p');

//             paragraphs.forEach((paragraph, index) => {
//               if (index === currentCycle) {
//                 set(paragraph, {
//                   opacity: textOpacity,
//                   x: gsap.utils.interpolate(0, 20, fadeProgress),
//                 });
//               } else {
//                 set(paragraph, {
//                   opacity: 0,
//                   x: 20,
//                 });
//               }
//             });
//           }

//           return;
//         }

//         // Après 6/8 : titre invisible
//         set(headingRef.current, {
//           opacity: 0,
//         });

//         // Tous les paragraphes deviennent invisibles
//         if (introCopyRef.current) {
//           const paragraphs =
//             introCopyRef.current.querySelectorAll<HTMLElement>('p');

//           paragraphs.forEach((paragraph) => {
//             set(paragraph, {
//               opacity: 0,
//               x: 20,
//             });
//           });
//         }

//         // Le conteneur reste présent
//         set(introRef.current, {
//           opacity: 1,
//         });
//       };

//       /* =====================================================
//          9. SCALE DE LA MAIN
//          6/8 → 7/8 : scale 1 → 20
//       ===================================================== */

//       const updateHandScale = (progress: number) => {
//         const scaleProgress = Math.min(
//           1,
//           Math.max(0, (progress - 6 / 8) / (1 / 8)),
//         );

//         const scale = gsap.utils.interpolate(1, 20, scaleProgress);

//         set(handContainerRef.current, {
//           scale,
//         });
//       };

//       /* =====================================================
//          10. OUVERTURE DES PANNEAUX
//       ===================================================== */

//       const openPanels = () => {
//         if (panelsOpened) return;

//         // Verrouillage logique immédiat
//         panelsOpened = true;

//         // Arrête les animations précédentes
//         gsap.killTweensOf([topPanelRef.current, bottomPanelRef.current]);

//         // Panneau supérieur
//         gsap.to(topPanelRef.current, {
//           yPercent: -100,
//           duration: 1.2,
//           ease: 'power3.inOut',
//           overwrite: true,

//           onComplete: () => {
//             gsap.set(topPanelRef.current, {
//               yPercent: -100,
//             });
//           },
//         });

//         // Panneau inférieur
//         gsap.to(bottomPanelRef.current, {
//           yPercent: 100,
//           duration: 1.2,
//           ease: 'power3.inOut',
//           overwrite: true,

//           onComplete: () => {
//             gsap.set(bottomPanelRef.current, {
//               yPercent: 100,
//             });
//           },
//         });
//       };

//       /* =====================================================
//          11. SCROLL AUTOMATIQUE
//       ===================================================== */

//       const continueAutomatically = (
//         trigger: ScrollTrigger,
//         pinnedHeight: number,
//       ) => {
//         if (autoCompleted) return;

//         autoCompleted = true;

//         // Position finale
//         const targetScroll = trigger.start + pinnedHeight;

//         // Animation du scroll
//         gsap.to(window, {
//           scrollTo: {
//             y: targetScroll,
//             autoKill: false,
//           },

//           duration: 2.5,
//           ease: 'power2.inOut',
//           overwrite: true,
//         });
//       };

//       /* =====================================================
//          12. HAUTEUR DU PIN
//       ===================================================== */

//       const pinnedHeight = window.innerHeight * PINNED_HEIGHT_MULTIPLIER;

//       /* =====================================================
//          13. SCROLL TRIGGER
//       ===================================================== */

//       const trigger = ScrollTrigger.create({
//         id: 'my-story-scroll',

//         trigger: stickyRef.current,

//         start: 'top top',

//         end: `+=${pinnedHeight}`,

//         pin: true,

//         pinSpacing: true,

//         /* ---------------------------------------------------
//            UPDATE
//         --------------------------------------------------- */

//         onUpdate: ({ progress }) => {
//           /* -----------------------------------------------
//              ROTATION
//           ----------------------------------------------- */

//           const rotationProgress = Math.min(
//             (progress * PINNED_HEIGHT_MULTIPLIER) / 5,
//             1,
//           );

//           const totalRotation = rotationProgress * 1800 - 90;

//           const rotationInCycle = ((totalRotation + 90) % 360) - 90;

//           // Rotation de la main
//           set(handContainerRef.current, {
//             rotationZ: rotationInCycle,
//           });

//           /* -----------------------------------------------
//              CYCLE
//           ----------------------------------------------- */

//           const newCycle = Math.floor((totalRotation + 90) / 360);

//           if (
//             newCycle !== currentCycle &&
//             newCycle >= 0 &&
//             newCycle < INTRO_HEADERS.length
//           ) {
//             currentCycle = newCycle;

//             // Actualise le titre et le paragraphe
//             updateHeader();

//             // Affiche l'image à partir du cycle 3
//             if (newCycle === 3) {
//               revealImageAndText();
//             } else {
//               hideImageAndText();
//             }
//           }

//           /* -----------------------------------------------
//              INTRO
//           ----------------------------------------------- */

//           updateIntro(progress);

//           /* -----------------------------------------------
//              DERNIER CYCLE
//              À 6/8 :
//              1. Le texte disparaît
//              2. Les panneaux s'ouvrent
//              3. Les panneaux restent ouverts
//              4. Le scroll continue automatiquement
//           ----------------------------------------------- */

//           if (progress >= 6 / 8 && currentCycle === INTRO_HEADERS.length - 1) {
//             openPanels();

//             continueAutomatically(trigger, pinnedHeight);
//           }

//           /* -----------------------------------------------
//              SCALE
//           ----------------------------------------------- */

//           updateHandScale(progress);
//         },

//         /* ---------------------------------------------------
//            SORTIE DU PIN
//         --------------------------------------------------- */

//         onLeave: () => {
//           if (!panelsOpened) return;

//           gsap.killTweensOf([topPanelRef.current, bottomPanelRef.current]);

//           gsap.set(topPanelRef.current, {
//             yPercent: -100,
//           });

//           gsap.set(bottomPanelRef.current, {
//             yPercent: 100,
//           });
//         },
//       });

//       /* =====================================================
//          14. INITIALISATION
//       ===================================================== */

//       updateHeader();

//       /* =====================================================
//          15. CLEANUP
//       ===================================================== */

//       return () => {
//         trigger.kill();

//         gsap.killTweensOf([
//           topPanelRef.current,
//           bottomPanelRef.current,
//           handContainerRef.current,
//           handRef.current,
//           handImageRef.current,
//           headingRef.current,
//         ]);

//         gsap.killTweensOf(window);
//       };
//     },
//     {
//       scope: containerRef,
//     },
//   );

//   /* =========================================================
//      RENDER
//   ========================================================= */

//   return (
//     <ReactLenis
//       root
//       options={{
//         lerp: 0.1,
//         duration: 1.5,
//       }}
//     >
//       <StoryRoot ref={containerRef}>
//         {/* HERO */}

//         <StoryHero component="section" ref={stickyRef}>
//           {/* PANNEAU HAUT */}

//           <TopPanel ref={topPanelRef} />

//           {/* PANNEAU BAS */}

//           <BottomPanel ref={bottomPanelRef} />

//           {/* CONTENEUR DE LA MAIN */}

//           <HandContainer ref={handContainerRef}>
//             {/* MAIN */}

//             <Hand ref={handRef}>
//               {/* IMAGE */}

//               <HandImage
//                 ref={handImageRef}
//                 src="/portrait.jpg"
//                 alt="Portrait"
//                 fill
//                 priority
//                 sizes="(max-width: 900px) 100vw, 800px"
//               />
//             </Hand>
//           </HandContainer>

//           {/* INTRO */}

//           <IntroContainer ref={introRef}>
//             {/* TITRE */}

//             <IntroTitle component="h1" ref={headingRef}>
//               <span>time to</span> be brave
//             </IntroTitle>

//             {/* PARAGRAPHES */}

//             <IntroCopy ref={introCopyRef}>
//               {INTRO_PARAGRAPHS.map((paragraph) => (
//                 <IntroParagraph
//                   key={paragraph.id}
//                   component="p"
//                   data-cycle={paragraph.id}
//                 >
//                   {paragraph.lines.map((line, index) => (
//                     <span key={index}>
//                       {line}

//                       {index < paragraph.lines.length - 1 && <br />}
//                     </span>
//                   ))}
//                 </IntroParagraph>
//               ))}
//             </IntroCopy>
//           </IntroContainer>
//         </StoryHero>
//       </StoryRoot>
//     </ReactLenis>
//   );
// }
