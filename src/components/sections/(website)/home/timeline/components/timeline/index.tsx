'use client';

import { RefObject } from 'react';

import {
  TimelineContainer,
  TimelineIntro,
  TimelineLabel,
  TimelineTitle,
  TimelineTitleAccent,
  TimelineTrack,
} from './Timeline.Styles';

import { timelineData } from './data/timelineData';

import JourneyPanel from './components/panel';
import JourneyProgress from './components/progress';

import { useJourneyTimeline } from './hooks/useJourneyTimeline';

interface JourneyTimelineProps {
  timelineRef: RefObject<HTMLDivElement | null>;
}

export default function Timeline({ timelineRef }: JourneyTimelineProps) {
  const { trackRef, progressRef } = useJourneyTimeline({
    timelineRef,
  });

  return (
    <TimelineContainer ref={timelineRef}>
      <TimelineIntro>
        <TimelineLabel>PARKI TREK / JOURNEY</TimelineLabel>

        <TimelineTitle component="h2">
          Une aventure
          <br />
          <TimelineTitleAccent component="span">
            étape par étape.
          </TimelineTitleAccent>
        </TimelineTitle>
      </TimelineIntro>

      <TimelineTrack ref={trackRef}>
        {timelineData.map((item) => (
          <JourneyPanel key={item.number} {...item} />
        ))}
      </TimelineTrack>

      <JourneyProgress progressRef={progressRef} />
    </TimelineContainer>
  );
}
