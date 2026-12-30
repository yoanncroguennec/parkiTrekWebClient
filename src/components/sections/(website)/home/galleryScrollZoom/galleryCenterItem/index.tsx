'use client';

import { useRef, useState } from 'react';

import { slides } from './data/gallery.data';
import { Background, Compass, Content } from './components';

import {
  GalleryCenterSection,
  GalleryCenterFooter,
  GalleryCenterCaption,
  GalleryCenterDivider,
  CenterCell,
  GalleryCenterZoomTarget,
} from './GalleryCenterItem.Styles';

import { useGalleryTransition, useCompassAnimation } from './hooks';

type GalleryCenterItemProps = {
  embedded?: boolean;
  className?: string;
  imageRef: React.RefObject<HTMLDivElement | null>;
};

export default function GalleryCenterItem({
  embedded = false,
  className,
  imageRef,
}: GalleryCenterItemProps) {
  const root = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);

  const current = slides[active];

  const { transitionTo } = useGalleryTransition({
    active,
    setActive,
    root,
  });

  useCompassAnimation(root);

  if (!current) return null;

  return (
    <CenterCell>
      <GalleryCenterZoomTarget ref={imageRef}>
        <GalleryCenterSection
          ref={root}
          component="section"
          className={className}
          data-embedded={embedded ? 'true' : undefined}
          aria-labelledby="gallery-heading"
        >
          <Background current={current} active={active} />

          <Compass />

          <Content
            current={current}
            active={active}
            onNavigate={transitionTo}
          />

          {!embedded && (
            <GalleryCenterFooter spacing={1.5}>
              <GalleryCenterCaption>
                EXPLORER — INSPIRER — AVANCER
              </GalleryCenterCaption>

              <GalleryCenterDivider />
            </GalleryCenterFooter>
          )}
        </GalleryCenterSection>
      </GalleryCenterZoomTarget>
    </CenterCell>
  );
}
