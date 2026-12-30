'use client';

import Link from 'next/link';

import { Box } from '@mui/material';

import { FiCamera, FiArrowRight, FiLayers } from 'react-icons/fi';

import { HiOutlineSparkles } from 'react-icons/hi2';
import { latestPhotos } from './constants/latestPhotos.constants';
import {
  FeaturedCorner,
  FeaturedPhoto,
  FeaturedPhotoBadge,
  FeaturedPhotoImage,
  FeaturedPhotoOverlay,
  FeaturedPhotoTitle,
  GalleryButton,
  GalleryGrid,
  MorePhotosArrow,
  MorePhotosCard,
  MorePhotosIcon,
  MorePhotosLabel,
  MorePhotosNumber,
  MosaicImage,
  PhotoMosaic,
  PhotosDescription,
  PhotosHeader,
  PhotosHeaderIcon,
  PhotosHeaderLeft,
  PhotosHeading,
  PhotosSection,
  PhotoTile,
} from './LatestPhotosSection.Styles';
import PhotoLensViewer from './photoLensViewer';

/* =========================================================
   TYPES
========================================================= */

export interface PhotoItem {
  id: string;
  title: string;
  image: string;
  href: string;
  location?: string;
  date?: string;
}

interface LatestPhotosProps {
  photos?: PhotoItem[];
  totalPhotos?: number;
  galleryUrl?: string;
  title?: string;
  description?: string;
}

export default function LatestPhotosSection({
  photos = latestPhotos,
  totalPhotos = 0,
  galleryUrl = '/photos',
  title = 'DERNIÈRES',
  description = 'Mes derniers clichés capturés lors de mes explorations.',
}: LatestPhotosProps) {
  if (!photos.length) return null;

  const featuredPhoto = photos[0];
  const mosaicPhotos = photos.slice(1, 5);

  return (
    <PhotosSection>
      {/* HEADER */}

      <PhotosHeader>
        <PhotosHeaderLeft>
          <PhotosHeaderIcon>
            <FiCamera />
          </PhotosHeaderIcon>

          <Box minWidth={0}>
            <PhotosHeading>
              {title} <Box component="span">PHOTOS</Box>
            </PhotosHeading>

            <PhotosDescription>{description}</PhotosDescription>
          </Box>
        </PhotosHeaderLeft>

        <GalleryButton
          component={Link}
          href={galleryUrl}
          endIcon={<FiArrowRight />}
        >
          Voir la galerie
        </GalleryButton>
      </PhotosHeader>

      {/* GALLERY */}

      <GalleryGrid>
        {/* FEATURED PHOTO */}

        <PhotoLensViewer
          image="/assets/imgs/file-explorer/lastFilesSections/photos/montBlanc.jpg"
          title="Lumières des Alpes"
          badge="Photo à la une"
          aperture="f/2.8"
          shutterSpeed="1/640 s"
          iso="ISO 100"
          focalLength="70 mm"
          priority
        />
        {/* <FeaturedPhoto
          component={Link}
          href={featuredPhoto.href}
          aria-label={`Voir la photo ${featuredPhoto.title}`}
        >
          <FeaturedPhotoImage
            className="featured-photo-image"
            src={featuredPhoto.image}
            alt={featuredPhoto.title}
            fill
            priority
            sizes="(max-width: 599px) 100vw, (max-width: 1199px) 60vw, 45vw"
          />

          <FeaturedPhotoOverlay />

          <FeaturedPhotoTitle>{featuredPhoto.title}</FeaturedPhotoTitle>

          <FeaturedCorner className="featured-corner top-left" />
          <FeaturedCorner className="featured-corner top-right" />
          <FeaturedCorner className="featured-corner bottom-left" />
          <FeaturedCorner className="featured-corner bottom-right" />

          <FeaturedPhotoBadge>
            <HiOutlineSparkles />
            Photo à la une
          </FeaturedPhotoBadge>
        </FeaturedPhoto> */}

        {/* MOSAIC */}

        <PhotoMosaic>
          {mosaicPhotos.map((photo) => (
            <PhotoTile
              key={photo.id}
              component={Link}
              href={photo.href}
              aria-label={`Voir ${photo.title}`}
            >
              <MosaicImage
                className="mosaic-image"
                src={photo.image}
                alt={photo.title}
                fill
                sizes="(max-width: 599px) 45vw, (max-width: 1199px) 35vw, 20vw"
              />
            </PhotoTile>
          ))}
        </PhotoMosaic>

        {/* MORE PHOTOS */}

        <MorePhotosCard
          component={Link}
          href={galleryUrl}
          aria-label={`Voir les ${totalPhotos} photos de la galerie`}
        >
          <MorePhotosIcon>
            <FiLayers />
          </MorePhotosIcon>

          <Box>
            <MorePhotosNumber>+{totalPhotos}</MorePhotosNumber>

            <MorePhotosLabel>autres photos</MorePhotosLabel>
          </Box>

          <MorePhotosArrow className="more-photos-arrow">
            <FiArrowRight />
          </MorePhotosArrow>
        </MorePhotosCard>
      </GalleryGrid>
    </PhotosSection>
  );
}
