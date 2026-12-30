'use client';

import JourneyCard from './components/card';
import type { IconType } from 'react-icons';
import {
  JourneyPanelContainer,
  JourneyPanelNumber,
  JourneyPanelImage,
  JourneyPanelDot,
  JourneyPanelVisual,
} from './Panel.Styles';

interface JourneyPanelProps {
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageMask: string;
  icon: IconType;
}
export default function JourneyPanel({
  number,
  category,
  title,
  description,
  image,
  imageMask,
  icon,
}: JourneyPanelProps) {
  return (
    <JourneyPanelContainer className="timeline-panel">
      <JourneyPanelVisual>
        <JourneyPanelNumber className="timeline-number" component="span">
          {number}
        </JourneyPanelNumber>

        <JourneyPanelImage
          className="timeline-image"
          image={image}
          imageMask={imageMask}
        />
      </JourneyPanelVisual>

      <JourneyPanelDot className="timeline-dot" />

      <JourneyCard
        category={category}
        title={title}
        description={description}
        icon={icon}
      />
    </JourneyPanelContainer>
  );
}
