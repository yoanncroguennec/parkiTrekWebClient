'use client';

import { MdArrowForward, MdCheckCircle } from 'react-icons/md';

import type { ParkiFeature } from '../../../../data/parkiTrekFeatures';

import {
  FeatureCardContainer,
  FeatureContent,
  FeatureIcon,
  FeatureBody,
  FeatureHeader,
  FeatureTitle,
  FeatureDescription,
  FeatureItems,
  FeatureItem,
} from './FeatureCard.Styles';

type Props = {
  feature: ParkiFeature;
};

export default function FeatureCard({ feature }: Props) {
  return (
    <FeatureCardContainer className="parki-feature-card">
      <FeatureContent>
        {/* =================================================
            ICON
        ================================================= */}

        <FeatureIcon featureColor={feature.color}>{feature.icon}</FeatureIcon>

        {/* =================================================
            CONTENT
        ================================================= */}

        <FeatureBody>
          {/* HEADER */}

          <FeatureHeader>
            <FeatureTitle>{feature.title}</FeatureTitle>

            <MdArrowForward size={16} color="#999" />
          </FeatureHeader>

          {/* DESCRIPTION */}

          <FeatureDescription>{feature.description}</FeatureDescription>

          {/* ITEMS */}

          <FeatureItems>
            {feature.items.map((item) => (
              <FeatureItem key={item}>
                <MdCheckCircle size={10} color={feature.color} />

                {item}
              </FeatureItem>
            ))}
          </FeatureItems>
        </FeatureBody>
      </FeatureContent>
    </FeatureCardContainer>
  );
}
