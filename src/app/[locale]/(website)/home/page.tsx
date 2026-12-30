'use client';

import { useState } from 'react';

// DATA
import { homeSections } from './data/homeSections.data';
import { ContainerApp } from '@/src/components/common/layouts';
import ScrollTopButton from '@/src/components/ui/actions/buttons/scrollTopButton';
import ScrollProgress_V1 from '@/src/components/effects/scroll/scrollProgress_V1';

export default function Home() {
  const [displayNavbar, setDisplayNavbar] = useState<boolean>(true);

  return (
    <ContainerApp displayNavbar={displayNavbar}>
      <ScrollProgress_V1 scrollProgressBgColor="linear-gradient(180deg, #72C889 0%, #38BDF8 50%, #2563EB 100%)" />

      {/* <MenuButtonComponent
        displayNavbar={displayNavbar}
        setDisplayNavbar={setDisplayNavbar}
      /> */}

      {homeSections.map((Section, index) => (
        <Section key={index} />
      ))}

      <ScrollTopButton />
    </ContainerApp>
  );
}
