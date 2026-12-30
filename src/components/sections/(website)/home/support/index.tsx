'use client';

import { useRef } from 'react';

import { cards } from './data/support.data';
import { Card } from './components';

import {
  CardsContainer,
  Header,
  SupportSectionRoot,
  Subtitle,
  Title,
  SolidarityText,
} from './SupportSection.styles';

import { useSupportAnimation } from './hooks/useSupportAnimation';

export default function SupportSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subTitleRef = useRef<HTMLParagraphElement | null>(null);
  const solidarityRef = useRef<HTMLParagraphElement | null>(null);
  const cardContainerRef = useRef<HTMLDivElement | null>(null);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useSupportAnimation({
    sectionRef,
    titleRef,
    subTitleRef,
    cardContainerRef,
    cardsRef,
    solidarityRef,
  });

  return (
    <SupportSectionRoot ref={sectionRef} component="section">
      <Header spacing={0}>
        <Title ref={titleRef} component="h2">
          Ensemble, faisons reculer Parkinson.
        </Title>

        <Subtitle ref={subTitleRef} component="p">
          Derrière chaque pas, un espoir. Unissons nos forces pour faire avancer
          la cause de Parkinson.
        </Subtitle>
      </Header>

      <CardsContainer ref={cardContainerRef}>
        <SolidarityText ref={solidarityRef} component="p">
          Solidarité
        </SolidarityText>

        {cards.map((card, index) => (
          <Card
            key={card.number}
            card={card}
            index={index}
            cardRef={(element) => {
              cardsRef.current[index] = element;
            }}
          />
        ))}
      </CardsContainer>
    </SupportSectionRoot>
  );
}
