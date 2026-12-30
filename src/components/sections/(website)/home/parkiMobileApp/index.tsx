'use client';

import { useRef } from 'react';

import {
  AppSection,
  AppContent,
  AppIntroColumn,
  AppPhonesColumn,
  AppFeaturesColumn,
} from './ParkiMobileAppSection.Styles';

import { AppIntro, AppPhones, AppFeatures, Background } from './components';

import { useParkiTrekAnimation } from './hooks/useParkiTrekAnimation';

export default function ParkiMobileAppSection() {
  /* =======================================================
     REFS
  ======================================================= */

  const rootRef = useRef<HTMLDivElement>(null);

  const introRef = useRef<HTMLDivElement>(null);

  const mainPhoneRef = useRef<HTMLDivElement>(null);

  const secondaryPhoneRef = useRef<HTMLDivElement>(null);

  const featureColumnRef = useRef<HTMLDivElement>(null);

  const mountainRef = useRef<HTMLDivElement>(null);

  const brushRef = useRef<HTMLDivElement>(null);

  const orbitRef = useRef<HTMLDivElement>(null);

  /* =======================================================
     GSAP
  ======================================================= */

  useParkiTrekAnimation({
    rootRef,
    introRef,
    mainPhoneRef,
    secondaryPhoneRef,
    featureColumnRef,
    mountainRef,
    brushRef,
    orbitRef,
  });

  return (
    <AppSection ref={rootRef} component="section">
      <Background
        brushRef={brushRef}
        orbitRef={orbitRef}
        mountainRef={mountainRef}
      />
      {/* =================================================
          CONTENT
      ================================================= */}

      <AppContent>
        {/* LEFT */}

        <AppIntroColumn ref={introRef}>
          <AppIntro />
        </AppIntroColumn>

        {/* CENTER */}

        <AppPhonesColumn>
          <AppPhones
            mainPhoneRef={mainPhoneRef}
            secondaryPhoneRef={secondaryPhoneRef}
          />
        </AppPhonesColumn>

        {/* RIGHT */}

        <AppFeaturesColumn ref={featureColumnRef}>
          <AppFeatures />
        </AppFeaturesColumn>
      </AppContent>
    </AppSection>
  );
}
