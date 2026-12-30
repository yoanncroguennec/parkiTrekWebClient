'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './depth-experience.css';

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   CONFIGURATION
========================================================= */

const CONFIG = {
  depth: 1200,
  perspective: 1800,
  scrub: 1,
  contentOffset: 100,
  contentScale: 0.85,
  contentBlur: 16,
};

/* =========================================================
   SECTIONS
========================================================= */

const SECTIONS = [
  {
    id: 1,
    title: 'THE BEGINNING',
    subtitle: 'Everything starts somewhere',
    color: '#18251F',
  },
  {
    id: 2,
    title: 'THE JOURNEY',
    subtitle: 'Go beyond your limits',
    color: '#263C32',
  },
  {
    id: 3,
    title: 'THE EXPERIENCE',
    subtitle: 'Discover another perspective',
    color: '#354D42',
  },
  {
    id: 4,
    title: 'THE FUTURE',
    subtitle: 'The adventure continues',
    color: '#17251F',
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function DepthExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  /* =======================================================
     GSAP
  ======================================================= */

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    const track = trackRef.current;

    if (!stage || !camera || !track) return;

    const panels = gsap.utils.toArray<HTMLElement>('.depth-panel');

    const contents = gsap.utils.toArray<HTMLElement>('.depth-content');

    const lastIndex = panels.length - 1;

    const ctx = gsap.context(() => {
      /* =====================================================
       INITIAL 3D POSITIONS
    ===================================================== */

      gsap.set(camera, {
        z: 0,
      });

      panels.forEach((panel, index) => {
        gsap.set(panel, {
          z: -index * CONFIG.depth,
          opacity: 1,
          scale: 1,
        });
      });

      contents.forEach((content, index) => {
        gsap.set(content, {
          opacity: index === 0 ? 1 : 0,
          y: index === 0 ? 0 : 100,
          scale: index === 0 ? 1 : 0.85,
          filter: index === 0 ? 'blur(0px)' : 'blur(16px)',
        });
      });

      /* =====================================================
       MASTER TIMELINE
    ===================================================== */

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: `+=${window.innerHeight * lastIndex}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      /* =====================================================
       CAMERA
    ===================================================== */

      timeline.to(
        camera,
        {
          z: lastIndex * CONFIG.depth,
          duration: lastIndex,
          ease: 'none',
        },
        0,
      );

      /* =====================================================
       CONTENT TRANSITIONS
    ===================================================== */

      for (let index = 1; index <= lastIndex; index++) {
        const previous = contents[index - 1];
        const current = contents[index];

        const position = index - 0.35;

        timeline.to(
          previous,
          {
            opacity: 0,
            y: -100,
            scale: 1.1,
            filter: 'blur(16px)',
            duration: 0.35,
            ease: 'none',
          },
          position,
        );

        timeline.fromTo(
          current,
          {
            opacity: 0,
            y: 100,
            scale: 0.85,
            filter: 'blur(16px)',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.65,
            ease: 'none',
          },
          position,
        );
      }
    }, stage);

    return () => ctx.revert();
  }, []);

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      {/* =====================================================
          FIXED GLOBAL STAGE
      ===================================================== */}

      <main ref={stageRef} className="depth-stage">
        {/* =================================================
            CAMERA
        ================================================= */}

        <div ref={cameraRef} className="depth-camera">
          {/* ===============================================
              3D WORLD
          =============================================== */}

          <div className="depth-world">
            {SECTIONS.map((section) => (
              <section
                key={section.id}
                className="depth-panel"
                style={{
                  backgroundColor: section.color,
                }}
              >
                <div className="depth-content">
                  <span className="depth-number">0{section.id}</span>

                  <h1>{section.title}</h1>

                  <p>{section.subtitle}</p>
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* =================================================
            FIXED UI
        ================================================= */}

        <div className="depth-progress">
          <span>SCROLL TO EXPLORE</span>
          <span className="depth-progress-line" />
        </div>
      </main>

      {/* =====================================================
          SCROLL TRACK
      ===================================================== */}

      <div
        ref={trackRef}
        className="depth-scroll-track"
        style={{
          height: `${SECTIONS.length * 100}vh`,
        }}
      />
    </>
  );
}
