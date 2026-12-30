'use client';

import { useTranslations } from 'next-intl';

import CircleCTA from '@/src/components/common/circleCTA';

import { MEDIA_DESKTOP_VIDEO } from './constants/MediaDesktop.constants';
import { VIDEO_MASK_STYLES } from './MediaDesktop.Styles';

export default function MediaDesktop() {
  const t = useTranslations('PaymentsDonationsPage.supportShowCase.circleCTA');

  return (
    <svg
      viewBox="0 0 1000 1000"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* =====================================================
          VIDEO
      ===================================================== */}

      <foreignObject x="0" y="0" width="1000" height="1000">
        <video autoPlay muted loop playsInline style={VIDEO_MASK_STYLES}>
          <source src={MEDIA_DESKTOP_VIDEO} type="video/mp4" />
        </video>
      </foreignObject>

      {/* =====================================================
          CIRCLE CTA
      ===================================================== */}

      <CircleCTA
        title={t('title')}
        subtitle={t('subtitle')}
        label={t('label')}
        href="/support"
        radius={200}
        x={735}
        y={590}
      />
    </svg>
  );
}
