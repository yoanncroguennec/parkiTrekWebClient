'use client';

import { useEffect, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { IoMdArrowForward } from 'react-icons/io';

import { dataCards } from './constants/links.constants';

export default function CardsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeCard = dataCards[activeIndex];

  // AUTOPLAY
  useEffect(() => {
    if (isPaused || dataCards.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dataCards.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  if (!activeCard) return null;

  return (
    <Stack
      sx={{
        width: '450px',
        maxWidth: '100%',
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* SLIDE */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '250px',
          overflow: 'hidden',
          borderRadius: '16px',
          transform: 'skew(-12deg)',
          boxShadow: '0 30px 55px rgba(0,0,0,.25)',
          isolation: 'isolate',
        }}
      >
        {/* IMAGE */}
        <Box
          key={`image-${activeIndex}`}
          sx={{
            position: 'absolute',
            inset: 0,
            animation: 'slideFade .8s ease',

            '@keyframes slideFade': {
              from: {
                opacity: 0,
                transform: 'skew(12deg) scale(1.15) translateX(35px)',
              },
              to: {
                opacity: 1,
                transform: 'skew(12deg) scale(1.3) translateX(0)',
              },
            },
          }}
        >
          <Image
            src={activeCard.imgBG}
            alt={activeCard.title}
            fill
            sizes="(max-width: 600px) 100vw, 450px"
            style={{
              objectFit: 'cover',
              transform: 'skew(12deg) scale(1.3)',
            }}
          />
        </Box>

        {/* OVERLAY */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background:
              'linear-gradient(90deg, rgba(0,0,0,.7), rgba(0,0,0,.08))',
          }}
        />

        {/* CONTENT */}
        <Stack
          key={`content-${activeIndex}`}
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            padding: '25px 35px',
            color: '#fff',
            transform: 'skew(12deg)',
            animation: 'contentEnter .7s ease',

            '@keyframes contentEnter': {
              from: {
                opacity: 0,
                translate: '0 15px',
              },
              to: {
                opacity: 1,
                translate: '0 0',
              },
            },
          }}
        >
          {/* TEXT + INDICATORS */}
          <Stack
            sx={{
              alignItems: 'flex-start',
              gap: 0.5,
            }}
          >
            {/* INDICATORS */}
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              sx={{
                gap: 1.5,
                mt: 2,
                justifyContent: 'center',
                width: '100%',
              }}
            >
              {dataCards.map((card, index) => {
                const active = activeIndex === index;

                return (
                  <Box
                    key={card.title}
                    component="button"
                    aria-label={`Afficher ${card.title}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => setActiveIndex(index)}
                    sx={{
                      cursor: 'pointer',
                      border: 0,
                      padding: 0,
                      width: active ? '32px' : '8px',
                      height: '8px',
                      borderRadius: '20px',
                      background: active
                        ? '#a6d94a'
                        : 'rgba(220, 240, 220, 0.35)',
                      boxShadow: active
                        ? '0 0 12px rgba(166, 217, 74, 0.55)'
                        : 'none',
                      transition: 'all .35s ease',

                      '&:hover': {
                        background: '#a6d94a',
                      },
                    }}
                  />
                );
              })}
            </Stack>

            {/* TITLE */}
            <Typography
              sx={{
                fontSize: '25px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
              }}
            >
              {activeCard.title}
            </Typography>

            {/* DESCRIPTION */}
            <Typography
              sx={{
                fontSize: '18px',
                whiteSpace: 'pre-line',
              }}
            >
              {activeCard.description}
            </Typography>
          </Stack>

          {/* ARROW */}
          <Link
            href={activeCard.url}
            aria-label={`Découvrir ${activeCard.title}`}
            style={{
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Stack
              sx={{
                border: '2px solid #fff',
                borderRadius: '100px',
                padding: '15px',
                color: '#fff',
                transition: '.3s ease',

                '&:hover': {
                  background: '#fff',
                  color: '#111',
                  transform: 'translateX(5px)',
                },
              }}
            >
              <IoMdArrowForward size={24} />
            </Stack>
          </Link>
        </Stack>
      </Box>
    </Stack>
  );
}
