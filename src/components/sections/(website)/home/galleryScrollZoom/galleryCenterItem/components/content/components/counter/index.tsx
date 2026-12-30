import Link from 'next/link';
// ICONS
import { FiArrowRight, FiCamera } from 'react-icons/fi';
// STYLES
import {
  GalleryActions,
  GalleryCTA,
  GalleryLabel,
  GalleryPhotoInfo,
  GalleryPhotoCount,
  GREEN,
} from './Counter.Styles';

export default function Counter() {
  return (
    <GalleryActions>
      <GalleryCTA
        component={Link}
        href="/galerie"
        aria-label="Découvrir toute la galerie Parki Trek"
        endIcon={<FiArrowRight size={21} />}
      >
        <GalleryLabel>VOIR PLUS</GalleryLabel>

        <GalleryPhotoInfo>
          <FiCamera color={GREEN} size={19} aria-hidden="true" />

          <GalleryPhotoCount component="span">150+</GalleryPhotoCount>
        </GalleryPhotoInfo>
      </GalleryCTA>
    </GalleryActions>
  );
}
