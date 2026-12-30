'use client';

import { Box } from '@mui/material';

import {
  BrandName,
  BrandSubtitle,
  GalleryBrand,
  GalleryContent,
  GalleryContentInner,
  GalleryDescription,
  GalleryEyebrow,
  GalleryEyebrowLabel,
  GalleryEyebrowLine,
  GalleryHeading,
} from './Content.Styles';

import { Counter, GalleryThumbnails } from './components';

type GallerySlideContent = {
  src: string;
  alt: string;
  category: string;
  number: string;
};

type Props = {
  current: GallerySlideContent;
  active: number;
  onNavigate: (index: number) => void;
};

export default function Content({ current, active, onNavigate }: Props) {
  return (
    <GalleryContent>
      <GalleryContentInner>
        <GalleryBrand spacing={1.5}>
          <Box>
            <BrandName component="p">PARKI TREK</BrandName>
            <BrandSubtitle component="p">
              NATURE · SPORT · SOLIDARITÉ
            </BrandSubtitle>
          </Box>
        </GalleryBrand>

        <GalleryEyebrow>
          <GalleryEyebrowLine />
          <GalleryEyebrowLabel>{current.category}</GalleryEyebrowLabel>
          <GalleryEyebrowLine />
        </GalleryEyebrow>

        <GalleryHeading id="gallery-heading" component="h2">
          La Galerie
          <br />
          en <em>bref.</em>
        </GalleryHeading>

        <GalleryDescription component="p">
          Des paysages, des rencontres et des moments forts qui racontent
          l&apos;aventure Parki Trek. Chaque image témoigne d&apos;un pas de
          plus vers le dépassement de soi.
        </GalleryDescription>

        <GalleryThumbnails
          active={active}
          current={current}
          onNavigate={onNavigate}
        />

        <Counter />
      </GalleryContentInner>
    </GalleryContent>
  );
}
