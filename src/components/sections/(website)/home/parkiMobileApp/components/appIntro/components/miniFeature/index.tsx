import type { ReactNode } from 'react';

import {
  MiniFeatureContainer,
  MiniFeatureIcon,
  MiniFeatureLabel,
} from './MiniFeature.Styles';

type MiniFeatureProps = {
  icon: ReactNode;
  label: string;
};

export default function MiniFeature({ icon, label }: MiniFeatureProps) {
  return (
    <MiniFeatureContainer>
      <MiniFeatureIcon>{icon}</MiniFeatureIcon>

      <MiniFeatureLabel>{label}</MiniFeatureLabel>
    </MiniFeatureContainer>
  );
}
