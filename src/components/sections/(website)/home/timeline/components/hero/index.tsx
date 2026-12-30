'use client';

import { useRef } from 'react';
import type { RefObject } from 'react';

import {
  useHeroBackgroundAnimation,
  useHeroTypographyAnimation,
} from './hooks';

import {
  Background,
  BackgroundImage,
  Content,
  Description,
  Eyebrow,
  HeroContainer,
  HeroTitle,
  HeroTitleAccent,
  ScrollIndicator,
  ScrollLine,
} from './Hero.Styles';

interface JourneyHeroProps {
  heroRef: RefObject<HTMLDivElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  heroBackgroundRef: RefObject<HTMLDivElement | null>;
}

export default function Hero({
  heroRef,
  contentRef,
  heroBackgroundRef,
}: JourneyHeroProps) {
  const firstImageRef = useRef<HTMLDivElement>(null);
  const secondImageRef = useRef<HTMLDivElement>(null);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const textEyebrowRef = useRef<HTMLParagraphElement>(null);
  const textDescriptionRef = useRef<HTMLParagraphElement>(null);
  const textScrollRef = useRef<HTMLSpanElement>(null);

  useHeroBackgroundAnimation({
    firstImageRef,
    secondImageRef,
  });

  useHeroTypographyAnimation({
    heroRef,
    textEyebrowRef,
    titleRef,
    textDescriptionRef,
    textScrollRef,
  });

  return (
    <HeroContainer ref={heroRef}>
      <Background
        ref={heroBackgroundRef}
        className="hero-background"
        aria-hidden="true"
      >
        <BackgroundImage ref={firstImageRef} />
        <BackgroundImage ref={secondImageRef} />
      </Background>

      <Content ref={contentRef} className="hero-content" component="div">
        <Eyebrow ref={textEyebrowRef} component="p">
          PARKI TREK
        </Eyebrow>

        <HeroTitle
          ref={titleRef}
          component="h1"
          aria-label="L'aventure commence ici."
        >
          L&apos;aventure
          <br />
          <HeroTitleAccent>commence ici.</HeroTitleAccent>
        </HeroTitle>

        <Description ref={textDescriptionRef} component="p">
          <span className="description-line">
            <span>Marcher, découvrir, sensibiliser.</span>
          </span>
          <span className="description-line">
            <span>Une aventure humaine et sportive</span>
          </span>
          <span className="description-line">
            <span>pour faire bouger les lignes autour de Parkinson.</span>
          </span>
        </Description>
      </Content>

      <ScrollIndicator>
        <span ref={textScrollRef}>SCROLLEZ</span>
        <ScrollLine />
      </ScrollIndicator>
    </HeroContainer>
  );
}
