'use client';

import { Fragment } from 'react';

// COMPONENTS
import { CurvedLine, QuoteDefault } from '@/src/components/ui';

// CONSTANTS
import {
  DONATION_STATS,
  IMPACT_SECTION_TEXT,
  IMPACT_QUOTE,
} from './constants/ImpactSection.constants';

// STYLES
import {
  ImpactSectionRoot,
  ImpactSectionHeader,
  ImpactSectionHeading,
  ImpactCard,
  ImpactCardTitle,
  ImpactStatsContainer,
  ImpactStat,
  ImpactStatIcon,
  ImpactStatValue,
  ImpactStatLabel,
  ImpactStatDivider,
} from './ImpactSection.Styles';

export default function ImpactSection() {
  const { heading, cardTitle } = IMPACT_SECTION_TEXT;

  return (
    <ImpactSectionRoot spacing={6}>
      {/* HEADER */}
      <ImpactSectionHeader spacing={1}>
        <ImpactSectionHeading variant="h6">{heading}</ImpactSectionHeading>

        <CurvedLine />
      </ImpactSectionHeader>

      {/* IMPACT CARD */}
      <ImpactCard spacing={2}>
        <ImpactCardTitle variant="h6">{cardTitle}</ImpactCardTitle>

        <ImpactStatsContainer>
          {DONATION_STATS.map(({ id, icon: Icon, value, label }) => (
            <Fragment key={id}>
              <ImpactStat>
                <ImpactStatIcon>
                  <Icon size={30} color="#F29305" />
                </ImpactStatIcon>

                <ImpactStatValue variant="h6">{value}</ImpactStatValue>

                <ImpactStatLabel variant="body1">{label}</ImpactStatLabel>
              </ImpactStat>

              {id !== DONATION_STATS.length && <ImpactStatDivider />}
            </Fragment>
          ))}
        </ImpactStatsContainer>
      </ImpactCard>

      {/* QUOTE */}
      <QuoteDefault quote={IMPACT_QUOTE} />
    </ImpactSectionRoot>
  );
}
