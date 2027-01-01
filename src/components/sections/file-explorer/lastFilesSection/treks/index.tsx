'use client';

import Link from 'next/link';

import { Box, Typography } from '@mui/material';

import {
  FiArrowRight,
  FiCalendar,
  FiMapPin,
  FiTrendingUp,
} from 'react-icons/fi';

import { HiOutlineSparkles } from 'react-icons/hi2';
import { CiMountain1 } from 'react-icons/ci';
import { FaMountain } from 'react-icons/fa';
import {
  FeaturedArrow,
  FeaturedBadge,
  FeaturedContent,
  FeaturedImage,
  FeaturedMeta,
  FeaturedOverlay,
  FeaturedPlay,
  FeaturedTitle,
  FeaturedTrek,
  MetaItem,
  SecondaryArrow,
  SecondaryContent,
  SecondaryImage,
  SecondaryImageWrapper,
  SecondaryLocation,
  SecondaryStat,
  SecondaryStats,
  SecondaryTitle,
  SecondaryTitleRow,
  SecondaryTrek,
  SecondaryTreks,
  TrekGrid,
  TrekHeader,
  TrekHeaderIcon,
  TrekHeaderLeft,
  TrekHeading,
  TrekSection,
  TrekSubtitle,
  ViewAllButton,
} from './LatestTreks.Styles';
import { latestTreks } from './constants/latestTreks.constants';

/* =========================================================
   TYPES
========================================================= */

export interface TrekItem {
  id: string;
  title: string;
  location: string;
  duration: string;
  distance: string;
  elevation: string;
  image: string;
  href: string;
  featured?: boolean;
}

interface LatestTreksProps {
  treks?: TrekItem[];
  allTreksUrl?: string;
  title?: string;
  description?: string;
}

export default function LatestTreks({
  treks = latestTreks,
  allTreksUrl = '/treks',
  title = 'Derniers',
  description = 'Mes aventures les plus récentes sur les sentiers.',
}: LatestTreksProps) {
  if (!treks.length) return null;

  const featuredTrek = treks[0];
  const secondaryTreks = treks.slice(1, 3);

  return (
    <TrekSection>
      {/* HEADER */}

      <TrekHeader>
        <TrekHeaderLeft>
          <TrekHeaderIcon>
            <CiMountain1 />
          </TrekHeaderIcon>

          <Box sx={{ minWidth: 0, }}>
            <TrekHeading>
              {title} <Box component="span">TREKS</Box>
            </TrekHeading>

            <TrekSubtitle>{description}</TrekSubtitle>
          </Box>
        </TrekHeaderLeft>

        <ViewAllButton
          component={Link}
          href={allTreksUrl}
          endIcon={<FiArrowRight />}
        >
          Voir tous les treks
        </ViewAllButton>
      </TrekHeader>

      {/* TREKS GRID */}

      <TrekGrid>
        {/* FEATURED TREK */}

        <FeaturedTrek
          component={Link}
          href={featuredTrek.href}
          aria-label={`Découvrir le trek ${featuredTrek.title}`}
        >
          <FeaturedImage
            className="featured-image"
            src={featuredTrek.image}
            alt={featuredTrek.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
          />

          <FeaturedOverlay />

          <FeaturedBadge>
            <HiOutlineSparkles />
            TREK À LA UNE
          </FeaturedBadge>

          <FeaturedPlay>
            <FiArrowRight />
          </FeaturedPlay>

          <FeaturedContent>
            <Box>
              <FeaturedTitle>{featuredTrek.title}</FeaturedTitle>
            </Box>

            <FeaturedMeta>
              <MetaItem>
                <FiMapPin />
                {featuredTrek.location}
              </MetaItem>

              <MetaItem>
                <FiCalendar />
                {featuredTrek.duration}
              </MetaItem>

              <MetaItem>
                <FiTrendingUp />
                {featuredTrek.distance}
              </MetaItem>

              <MetaItem>
                <FaMountain />
                {featuredTrek.elevation}
              </MetaItem>
            </FeaturedMeta>

            <FeaturedArrow className="featured-arrow">
              <FiArrowRight />
            </FeaturedArrow>
          </FeaturedContent>
        </FeaturedTrek>

        {/* SECONDARY TREKS */}

        <SecondaryTreks>
          {secondaryTreks.map((trek) => (
            <SecondaryTrek
              key={trek.id}
              component={Link}
              href={trek.href}
              aria-label={`Découvrir le trek ${trek.title}`}
            >
              <SecondaryImageWrapper>
                <SecondaryImage
                  className="secondary-image"
                  src={trek.image}
                  alt={trek.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                />
              </SecondaryImageWrapper>

              <SecondaryContent>
                <SecondaryTitleRow>
                  <FaMountain />

                  <SecondaryTitle>{trek.title}</SecondaryTitle>
                </SecondaryTitleRow>

                <SecondaryLocation>
                  <FiMapPin />

                  <Typography>{trek.location}</Typography>
                </SecondaryLocation>

                <SecondaryStats>
                  <SecondaryStat>
                    <FiCalendar />
                    <Typography>{trek.duration}</Typography>
                  </SecondaryStat>

                  <SecondaryStat>
                    <FiTrendingUp />
                    <Typography>{trek.elevation}</Typography>
                  </SecondaryStat>
                </SecondaryStats>

                <SecondaryArrow className="secondary-arrow">
                  <FiArrowRight />
                </SecondaryArrow>
              </SecondaryContent>
            </SecondaryTrek>
          ))}
        </SecondaryTreks>
      </TrekGrid>
    </TrekSection>
  );
}
