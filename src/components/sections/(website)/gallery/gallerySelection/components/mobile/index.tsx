'use client';

import { useRouter } from 'next/navigation';
// STYLES
import {
  GallerySvg,
  GalleryVideo,
  InteractiveArea,
  MobileGallery,
  SectionSubtitle,
  SectionTitle,
} from './GallerySelection_Mobile.Styles';
import {
  GALLERY_BG_PHOTO,
  GALLERY_BG_VIDEO,
} from '../../constants/GallerySelection.constants';

export default function GallerySelection_Mobile() {
  const router = useRouter();

  return (
    <MobileGallery>
      <GallerySvg viewBox="0 0 1000 1000">
        <defs>
          {/* Forme supérieure */}
          <clipPath id="yang">
            <path
              d="
                M500 0
                A500 500 0 1 1 500 1000
                A250 250 0 1 0 500 500
                A250 250 0 1 1 500 0
              "
            />
          </clipPath>

          {/* Forme inférieure */}
          <clipPath id="yin">
            <path
              d="
                M500 1000
                A500 500 0 1 1 500 0
                A250 250 0 1 0 500 500
                A250 250 0 1 1 500 1000
              "
            />
          </clipPath>
        </defs>

        {/* VIDEO */}
        <InteractiveArea onClick={() => router.push('/gallery/videos')}>
          <foreignObject
            x="0"
            y="0"
            width="1000"
            height="1000"
            clipPath="url(#yang)"
          >
            <GalleryVideo autoPlay muted loop playsInline>
              <source src={GALLERY_BG_VIDEO} type="video/mp4" />
            </GalleryVideo>
          </foreignObject>
        </InteractiveArea>

        {/* Image trek */}
        <InteractiveArea onClick={() => router.push('/gallery/photos')}>
          <image
            href={GALLERY_BG_PHOTO}
            width="1000"
            height="1000"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#yin)"
          />
        </InteractiveArea>
        {/* Texte dans la partie haute */}
        <SectionTitle x="500" y="170" textAnchor="middle">
          VIDÉOS
        </SectionTitle>

        {/* <SectionSubtitle x="550" y="350" textAnchor="middle">
          Suivre en direct l&apos;aventure
        </SectionSubtitle> */}

        {/* Texte dans la partie basse */}
        <SectionTitle x="500" y="650" textAnchor="middle">
          Photos
        </SectionTitle>

        {/* <SectionSubtitle x="500" y="850" textAnchor="middle">
          Explorer les paysages
        </SectionSubtitle> */}

        {/* contour */}
        <circle
          cx="500"
          cy="500"
          r="495"
          fill="none"
          stroke="rgba(0, 0, 0, 0.3)"
          strokeWidth="10"
        />

        {/* cercle blanc */}
        <circle cx="500" cy="250" r="45" fill="white" />

        {/* cercle noir */}
        <circle cx="500" cy="750" r="45" fill="#111" />
      </GallerySvg>
    </MobileGallery>
  );
}
