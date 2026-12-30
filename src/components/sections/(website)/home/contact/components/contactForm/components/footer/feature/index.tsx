'use client';

import { ReactNode } from 'react';

// STYLES
import {
  ContactFeatureAccent,
  ContactFeatureIcon,
  ContactFeatureItem,
  ContactFeatureTitle,
} from './Feature.Styles';

/* =====================================================
   TYPES
===================================================== */

interface FeatureProps {
  className?: string;
  icon: ReactNode;
  title: string;
}

/* =====================================================
   COMPONENT
===================================================== */

export function Feature({ className, icon, title }: FeatureProps) {
  return (
    <ContactFeatureItem className={className}>
      <ContactFeatureIcon>{icon}</ContactFeatureIcon>

      <ContactFeatureTitle>{title}</ContactFeatureTitle>

      <ContactFeatureAccent />
    </ContactFeatureItem>
  );
}
