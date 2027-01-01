import {
  // FiAperture,
  // FiBattery,
  // FiCamera,
  FiPlus,
  // FiSparkles,
} from 'react-icons/fi';

import { HiOutlineSparkles } from 'react-icons/hi2';
import { CiMountain1 } from 'react-icons/ci';
import {
  CameraSettings,
  CompositionGrid,
  CornerMarker,
  FeaturedBadge,
  FocusArea,
  FocusFrame,
  FocusPlus,
  LensContainer,
  LensFooter,
  LensFrame,
  LensHeader,
  LensPhoto,
  LensReflection,
  LensRing,
  LensSideLabel,
  LensStatus,
  LensTitle,
  PhotoOverlay,
  RawBadge,
} from './PhotoLensViewer.Styles';
import { PiBatteryHighBold } from 'react-icons/pi';

/* =========================================================
   TYPES
========================================================= */

interface PhotoLensViewerProps {
  image: string;
  title?: string;
  badge?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: string;
  focalLength?: string;
  priority?: boolean;
}

export default function PhotoLensViewer({
  image,
  title = 'Lumières des Alpes',
  badge = 'Photo à la une',
  aperture = 'f/2.8',
  shutterSpeed = '1/640 s',
  iso = 'ISO 100',
  focalLength = '70 mm',
  priority = false,
}: PhotoLensViewerProps) {
  return (
    <LensContainer>
      {/* PHOTO */}

      <LensPhoto
        className="lens-photo"
        src={image}
        alt={title}
        fill
        priority={priority}
        sizes="(max-width: 600px) 100vw, 90vw"
      />

      <PhotoOverlay />

      {/* OBJECTIVE */}

      <LensFrame />
      <LensRing />
      <LensReflection />

      {/* COMPOSITION GRID */}

      <CompositionGrid />

      {/* HEADER */}
      <LensHeader>
        <LensTitle>
          <CiMountain1 />
          <span>{title}</span>
        </LensTitle>

        <LensStatus>
          <RawBadge>RAW</RawBadge>
          <PiBatteryHighBold />
        </LensStatus>
      </LensHeader>

      {/* FOCUS */}
      <FocusArea className="lens-focus">
        <FocusFrame />
        <FocusPlus>
          <FiPlus />
        </FocusPlus>
      </FocusArea>

      {/* CORNERS */}
      <CornerMarker className="top-left" />
      <CornerMarker className="top-right" />
      <CornerMarker className="bottom-left" />
      <CornerMarker className="bottom-right" />

      {/* LENS INFORMATION */}
      <LensSideLabel className="left">ZOOM LENS · 24-70mm</LensSideLabel>

      <LensSideLabel className="right">1:2.8 · Ø82mm</LensSideLabel>

      {/* FOOTER */}
      <LensFooter>
        <FeaturedBadge>
          <HiOutlineSparkles />
          {badge}
        </FeaturedBadge>

        <CameraSettings>
          <span>
            {aperture}
            <i />
          </span>

          <span>
            {shutterSpeed}
            <i />
          </span>

          <span>
            {iso}
            <i />
          </span>

          <span>{focalLength}</span>
        </CameraSettings>
      </LensFooter>
    </LensContainer>
  );
}
