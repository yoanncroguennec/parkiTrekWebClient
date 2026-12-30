'use client';

import type { MouseEvent } from 'react';

import { Breadcrumbs } from '@mui/material';
import { MdOutlineArrowRight } from 'react-icons/md';

// TYPES
import type { FileItem } from '@/src/functions/documents/document.functions';

// STYLES
import {
  PrimaryBreadcrumbContainer,
  PrimaryBreadcrumbItem,
} from './PrimaryBreadcrumb.Styles';

/* =========================================================
   TYPES
========================================================= */

interface PrimaryBreadcrumbProps {
  path: FileItem[];
  goBack: (index: number) => void;

  rootLabel?: string;
  maxItems?: number;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function PrimaryBreadcrumb({
  path,
  goBack,
  rootLabel = 'Photos',
  maxItems = 3,
}: PrimaryBreadcrumbProps) {
  /* =========================================================
     NAVIGATION
  ========================================================= */

  const handleNavigation = (
    event: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    event.stopPropagation();
    goBack(index);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <PrimaryBreadcrumbContainer>
      <Breadcrumbs
        aria-label="Fil d'Ariane"
        maxItems={maxItems}
        separator={<MdOutlineArrowRight color="#FFF" size={22} />}
      >
        {/* ROOT */}

        <PrimaryBreadcrumbItem
          type="button"
          onClick={(event) => handleNavigation(event, -1)}
        >
          {rootLabel}
        </PrimaryBreadcrumbItem>

        {/* PATH */}

        {path.map((folder, index) => (
          <PrimaryBreadcrumbItem
            key={folder.id}
            type="button"
            onClick={(event) => handleNavigation(event, index)}
            aria-current={index === path.length - 1 ? 'location' : undefined}
          >
            {folder.name}
          </PrimaryBreadcrumbItem>
        ))}
      </Breadcrumbs>
    </PrimaryBreadcrumbContainer>
  );
}
