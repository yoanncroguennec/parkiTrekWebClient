'use client';

import { CenterReveal } from '@/src/components/common/animations';
import { ContainerApp } from '@/src/components/common/layouts';
import { galleryClientSections } from './data/galleryClientSections.data';

export default function GalleryClient() {
  return (
    <>
      <CenterReveal />
      <ContainerApp>
        {galleryClientSections.map((Section, index) => (
          <Section key={index} />
        ))}
      </ContainerApp>
    </>
  );
}
