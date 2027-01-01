'use client';

import { useRef, useState } from 'react';

import { Box, Stack, Typography } from '@mui/material';

import { FaYoutube, FaPlay } from 'react-icons/fa';

import {
  FiChevronLeft,
  FiChevronRight,
  FiArrowRight,
  FiEye,
} from 'react-icons/fi';
import {
  CarouselArrow,
  CarouselDot,
  CarouselNavigation,
  CarouselTrack,
  CarouselWrapper,
  PlayButton,
  ShowcaseContainer,
  VideoCard,
  VideoDuration,
  VideoInformation,
  VideoMetadata,
  VideoThumbnail,
  VideoTitle,
  VideoTitleRow,
  YoutubeBrand,
  YoutubeChannelButton,
  YoutubeDescription,
  YoutubeHeading,
  YoutubeIntro,
  YoutubeSection,
} from './LatestYoutubeVideosSection.Styles';
import { youtubeVideos } from './constants/latestVideos.constants';

/* =========================================================
   TYPES
========================================================= */

export interface YoutubeVideo {
  id: string;
  title: string;
  views: string;
  publishedAt: string;
  duration: string;
  thumbnail: string;
}

interface LatestYoutubeVideosSectionProps {
  videos?: YoutubeVideo[];
  channelUrl: string;
  title?: string;
  description?: string;
}

export default function LatestYoutubeVideosSection({
  videos = youtubeVideos,
  channelUrl,
  title = 'Dernières Vidéos',
  description = 'Découvrez mes dernières vidéos, tutos et aventures au rythme de mes explorations.',
}: LatestYoutubeVideosSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToVideo = (index: number) => {
    const track = trackRef.current;

    if (!track) return;

    const card = track.children[index] as HTMLElement | undefined;

    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    });

    setActiveIndex(index);
  };

  const handlePrevious = () => {
    const nextIndex = Math.max(0, activeIndex - 1);
    scrollToVideo(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = Math.min(videos.length - 1, activeIndex + 1);
    scrollToVideo(nextIndex);
  };

  const handleScroll = () => {
    const track = trackRef.current;

    if (!track || !track.children.length) return;

    const firstCard = track.children[0] as HTMLElement;
    const cardWidth = firstCard.offsetWidth + 20;

    const index = Math.round(track.scrollLeft / cardWidth);

    setActiveIndex(Math.min(index, videos.length - 1));
  };

  return (
    <YoutubeSection>
      <ShowcaseContainer>
        {/* INTRO */}

        <YoutubeIntro>
          <YoutubeBrand>
            <FaYoutube />
            <Typography
              component="span"
              sx={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.5px',
              }}
            >
              YOUTUBE
            </Typography>
          </YoutubeBrand>

          <Box>
            <YoutubeHeading>
              {title} <Box component="span">YouTube</Box>
            </YoutubeHeading>

            <YoutubeDescription sx={{ mt: 1 }}>
              {description}
            </YoutubeDescription>
          </Box>

          <YoutubeChannelButton
            component="a"
            href={channelUrl}
            // target="_blank"
            rel="noopener noreferrer"
            endIcon={<FiArrowRight />}
          >
            <FaPlay />
            Voir sur YouTube
          </YoutubeChannelButton>
        </YoutubeIntro>

        {/* VIDEO CAROUSEL */}

        <CarouselWrapper>
          <CarouselTrack ref={trackRef} onScroll={handleScroll}>
            {videos.map((video) => (
              <VideoCard key={video.id}>
                <VideoThumbnail
                  sx={{
                    backgroundImage: `url("${video.thumbnail}")`,
                  }}
                >
                  <PlayButton
                    className="video-play"
                    component="a"
                    href={`https://www.youtube.com/watch?v=${video.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Lire ${video.title} sur YouTube`}
                  >
                    <FaPlay />
                  </PlayButton>

                  <VideoDuration>{video.duration}</VideoDuration>
                </VideoThumbnail>

                <VideoInformation>
                  <VideoTitleRow>
                    <FaYoutube />

                    <VideoTitle title={video.title}>{video.title}</VideoTitle>
                  </VideoTitleRow>

                  <VideoMetadata>
                    <FiEye />

                    <Typography>
                      {video.views} vues · {video.publishedAt}
                    </Typography>
                  </VideoMetadata>
                </VideoInformation>
              </VideoCard>
            ))}
          </CarouselTrack>

          {/* NAVIGATION */}

          {videos.length > 1 && (
            <CarouselNavigation>
              <CarouselArrow
                aria-label="Vidéo précédente"
                onClick={handlePrevious}
                disabled={activeIndex === 0}
              >
                <FiChevronLeft />
              </CarouselArrow>

              <Stack
                sx={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 0.8,
                }}
              >
                {videos.map((video, index) => (
                  <Box
                    key={video.id}
                    onClick={() => scrollToVideo(index)}
                    sx={{ cursor: 'pointer', display: 'flex' }}
                    aria-label={`Afficher la vidéo ${index + 1}`}
                  >
                    <CarouselDot active={activeIndex === index} />
                  </Box>
                ))}
              </Stack>

              <CarouselArrow
                aria-label="Vidéo suivante"
                onClick={handleNext}
                disabled={activeIndex >= videos.length - 1}
              >
                <FiChevronRight />
              </CarouselArrow>
            </CarouselNavigation>
          )}
        </CarouselWrapper>
      </ShowcaseContainer>
    </YoutubeSection>
  );
}
