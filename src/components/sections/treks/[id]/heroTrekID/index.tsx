// LAYOUTS
import { SplitLayout } from '@/src/components/common/layouts';
// DATAS
import { Area } from '@/src/constants/data/treks/map/data';
// COMPONENTS
import { BackgroundImage } from '@/src/components/common/media';
// COMPONENTS
import { HeroHeader, HeroIntro, HeroStats, SpiralHero } from './components';

const img2 = '/assets/imgs/treks/id/heroTrekID/img2.jpg';

type Props = {
  selectedArea: Area;
};

export default function HeroTrekIDSection({ selectedArea }: Props) {
  return (
    <BackgroundImage src={img2} alt="Parki Trek" priority>
      <HeroHeader selectedArea={selectedArea} />

      {/* CONTENT */}
      <SplitLayout
        left={<HeroIntro selectedArea={selectedArea} />}
        right={<SpiralHero />}
        maxWidth="xl"
        mobilePosition="background"
        mobileOverlay
        mobileOverlayColor="rgba(0,0,0,.6)"
        mobileOverlayPaddingVertical={40}
        mobileOverlayPaddingHorizontal={24}
        mobileOverlayBorderRadius={20}
      />

      <HeroStats selectedArea={selectedArea} />
      {/* <HeroContent selectedArea={selectedArea} /> */}
    </BackgroundImage>
  );
}
