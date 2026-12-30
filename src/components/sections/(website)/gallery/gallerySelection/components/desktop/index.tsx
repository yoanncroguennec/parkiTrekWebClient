'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
// CONSTANTS
import { GALLERY_BG_VIDEO } from '../../constants/GallerySelection.constants';
// ICONS
import { CiPlay1 } from 'react-icons/ci';
// STYLES
import {
  CardContent,
  CardDivider,
  CardTitle,
  GalleryStage,
  PhotoCard,
  PlayAction,
  VideoBackground,
  VideoCard,
  VideoOverlay,
} from './GallerySelection_Desktop.Styles';

export default function GallerySelection_Desktop() {
  const locale = useLocale();

  return (
    <GalleryStage>
      {/* PHOTOS */}
      <Link href={`/${locale}/gallery/photos`}>
        <PhotoCard className="gallery-photo-card">
          <CardTitle variant="h3">PHOTOS</CardTitle>

          <CardDivider />

          <PlayAction>
            <CiPlay1 size={38} color="#fff" />
          </PlayAction>
        </PhotoCard>
      </Link>

      {/* VIDEOS */}
      <Link href={`/${locale}/gallery/videos`}>
        <VideoCard className="gallery-video-card">
          <VideoBackground autoPlay muted loop playsInline>
            <source src={GALLERY_BG_VIDEO} type="video/mp4" />
          </VideoBackground>

          <VideoOverlay />

          <CardContent>
            <CardTitle variant="h3">VIDÉOS</CardTitle>

            <CardDivider />

            <PlayAction>
              <CiPlay1 size={38} color="#fff" />
            </PlayAction>
          </CardContent>
        </VideoCard>
      </Link>
    </GalleryStage>
  );
}
