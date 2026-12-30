// LAYOUTS
import { SplitLayout } from '@/src/components/common/layouts';
// UI
import CircularCarouselImages from '@/src/components/ui/data-display/carousels/circularCarouselImages';
// DATA
import { galleryHeroImages } from './data/galleryHeroImages.data';
// STYLES
import { Description, GalleryHeroContainer, Title } from './GalleryHero.Styles';

export default function GalleryHeroSection() {
  return (
    <GalleryHeroContainer component="section">
      <SplitLayout
        left={
          <>
            <Title component="h1" variant="h1" gutterBottom>
              Bienvenue sur nos sentiers d&apos;aventure
            </Title>

            <Description component="p" variant="body1">
              Chaque image et chaque instant capturent les pas que nous traçons,
              de la France à l&apos;Europe, pour avancer contre la maladie de
              Parkinson.
            </Description>
          </>
        }
        right={<CircularCarouselImages images={galleryHeroImages} />}
        mobilePosition="background"
        leftColumnProps={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
        mobileOverlay
        mobileOverlayColor="rgba(0, 0, 0, 0.5)"
        mobileOverlayPaddingVertical={40}
        mobileOverlayPaddingHorizontal={24}
        mobileOverlayWidth="100vw"
      />
    </GalleryHeroContainer>
  );
}
