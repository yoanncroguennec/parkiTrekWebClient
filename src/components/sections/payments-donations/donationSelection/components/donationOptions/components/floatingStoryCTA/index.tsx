import { CurvedPath, ClipPath } from '@/src/components/common/shapes';
import { Tooltip } from '@/src/components/ui';

import {
  FloatingStoryRoot,
  FloatingStoryCurvedPath,
  FloatingStoryButton,
  FloatingStoryVideo,
  FloatingStoryText,
} from './FloatingStoryCTA.Styles';

const VIDEO_SRC =
  '/assets/videos/Summiting the Matterhorn with an FPV Drone.mp4';

export default function FloatingStoryCTA() {
  return (
    <FloatingStoryRoot>
      <FloatingStoryCurvedPath>
        <CurvedPath />
      </FloatingStoryCurvedPath>

      <Tooltip title="Voir la vidéo">
        <FloatingStoryButton>
          <FloatingStoryVideo>
            <ClipPath form="arrow_1" width="100%" height="100%">
              <video autoPlay muted loop playsInline>
                <source src={VIDEO_SRC} type="video/mp4" />
              </video>
            </ClipPath>
          </FloatingStoryVideo>

          <FloatingStoryText variant="h6">
            Découvrir l&apos;histoire
            <br />
            de Parki Trek
          </FloatingStoryText>
        </FloatingStoryButton>
      </Tooltip>
    </FloatingStoryRoot>
  );
}
