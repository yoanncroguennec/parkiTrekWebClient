'use client';

import { useState } from 'react';

import { Header, Stats, TrekMap } from './components';

import { countries } from './components/trekMap/data/TrekMap.data';

import { TrekContainer } from './TrekSection.Styles';

export default function TrekSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentCountry = countries[currentIndex];

  return (
    <TrekContainer>
      <Header
        currentCountry={currentCountry}
        setCurrentIndex={setCurrentIndex}
      />

      <TrekMap currentCountry={currentCountry} />

      <Stats />
    </TrekContainer>
  );
}
