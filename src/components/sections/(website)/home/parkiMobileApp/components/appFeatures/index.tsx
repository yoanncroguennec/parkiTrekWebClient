'use client';

// COMPONENTS
import { FeatureCard } from './components';
// DATAS
import { parkiTrekFeatures } from '../../data/parkiTrekFeatures';
// ICONS
import { MdArrowForward } from 'react-icons/md';
// STYLES
import {
  FeaturesContainer,
  FeaturesSignature,
  FeaturesSignatureText,
  FeaturesSignatureAccent,
  FeaturesList,
  MoreFeatureCard,
  MoreFeatureContent,
  MoreFeatureNumber,
  MoreFeatureLabel,
  MoreFeatureButton,
} from './AppFeatures.Styles';

export default function AppFeatures() {
  return (
    <FeaturesContainer>
      {/* =================================================
          SIGNATURE
      ================================================= */}

      <FeaturesSignature>
        <FeaturesSignatureText>
          Bouger
          <br />
          <FeaturesSignatureAccent component="span">
            pour demain
          </FeaturesSignatureAccent>
        </FeaturesSignatureText>
      </FeaturesSignature>

      {/* =================================================
          FEATURES
      ================================================= */}

      <FeaturesList>
        {parkiTrekFeatures.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </FeaturesList>

      {/* =================================================
          MORE
      ================================================= */}

      <MoreFeatureCard className="parki-feature-card">
        <MoreFeatureContent>
          <MoreFeatureNumber>+10</MoreFeatureNumber>

          <MoreFeatureLabel>fonctionnalités au total</MoreFeatureLabel>
        </MoreFeatureContent>

        <MoreFeatureButton>
          <MdArrowForward />
        </MoreFeatureButton>
      </MoreFeatureCard>
    </FeaturesContainer>
  );
}
