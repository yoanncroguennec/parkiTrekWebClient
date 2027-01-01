'use client';

import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { FaArrowRight } from 'react-icons/fa';

import { dataCards, pillars } from './constants/links.constants';
import { BACKGROUND_GLOWS } from '../(website)/file-explorer/data';

import { BackgroundGlow, PrimaryButton } from '@/src/components/ui';
import { ContainerApp } from '@/src/components/common/layouts';
import { WhiteFlash } from '@/src/components/effects';

import EarthModel from './components/EarthModel';

import {
  PageLinksContainer,
  BrandTitle,
  BrandAccent,
  BrandSubtitle,
  SectionLabel,
  PillarsGrid,
  PillarCard,
  PillarTitle,
  PillarDescription,
  WebsiteContainer,
  WebsiteCard,
  EarthModelWrapper,
  WebsiteContent,
  WebsiteTitle,
  WebsiteDescription,
  WebsiteArrow,
} from './PageLinks.Styles';
import Image from 'next/image';
import { IoMdArrowForward } from 'react-icons/io';
import Link from 'next/link';
import CardsSlider from './CardsSlider';

export default function PageLinks() {
  const [isHovered, setIsHovered] = useState(false);
  const [active, setActive] = useState(true);

  return (
    <>
      <WhiteFlash />

      <ContainerApp>
        <PageLinksContainer>
          {/* BACKGROUND */}
          {BACKGROUND_GLOWS.map((glow, index) => (
            <BackgroundGlow key={index} {...glow} />
          ))}

          {/* BRAND */}
          <BrandTitle>
            PARKI
            <BrandAccent component="span">TREK</BrandAccent>
          </BrandTitle>

          <BrandSubtitle>SPORT · TREKS · SENSIBILISER</BrandSubtitle>

          <SectionLabel>DÉCOUVRIR LE PROJET</SectionLabel>

          {/* PILLARS */}
          <PillarsGrid>
            {pillars.map(({ title, icon: Icon, description }) => (
              <PillarCard key={title}>
                <Stack sx={{ flexDirection: 'row', gap: 1.5 }}>
                  <Icon color="#FFF" size={24} />

                  <PillarTitle>{title}</PillarTitle>
                </Stack>

                <PillarDescription>{description}</PillarDescription>
              </PillarCard>
            ))}
          </PillarsGrid>

          {/* WEBSITE */}
          <WebsiteContainer>
            <WebsiteCard
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* EARTH 3D */}
              <EarthModelWrapper className="earth-model">
                <EarthModel isHovered={isHovered} />
              </EarthModelWrapper>

              {/* CONTENT */}
              <WebsiteContent>
                <WebsiteTitle>
                  SITE
                  <BrandAccent component="span">OFFICIEL</BrandAccent>
                </WebsiteTitle>

                <WebsiteDescription>
                  Retrouver le projet, les treks, les actualités et tous les
                  sponsors / partenariats.
                </WebsiteDescription>

                <WebsiteArrow href="#">
                  <FaArrowRight />
                </WebsiteArrow>
              </WebsiteContent>
            </WebsiteCard>
          </WebsiteContainer>

          <CardsSlider />

          <PrimaryButton
            buttons={[
              {
                icon: FaArrowRight,
                // ref: donateRef,
                text: 'Soutenir le projet',
                variant: 'contained',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255,255,255,.9)',
                background: 'linear-gradient(90deg, #22c55e, #84cc16)',
                boxShadow: '0 15px 35px rgba(34,197,94,.35)',
                backgroundHover: 'linear-gradient(90deg, #22c55e, #84cc16)',
              },
              {
                // ref: supportRef,
                text: 'Rejoindre la communauté',
                variant: 'outlined',
              },
            ]}
          />
        </PageLinksContainer>
      </ContainerApp>
    </>
  );
}
