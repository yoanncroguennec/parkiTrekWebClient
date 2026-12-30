// STYLES
import {
  HeroImage,
  ImageMask,
  HeroImageElement,
  ImageLabel,
  ImageLabelIcon,
  ImageLabelText,
} from './ImageIllustration.Styles';

const whyParkiTrek = '/assets/imgs/home/whyParkiTrek/whyParkiTrek.png';

export default function ImageIllustration() {
  return (
    <HeroImage>
      <ImageMask>
        <HeroImageElement
          className="hero-illustration-image"
          src={whyParkiTrek}
          alt="Trekkeur Parki Trek"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 48vw"
        />
      </ImageMask>

      <ImageLabel className="hero-illustration-label">
        <ImageLabelIcon className="hero-illustration-label-icon" />

        <ImageLabelText className="hero-illustration-label-text">
          AVANCER
        </ImageLabelText>
      </ImageLabel>
    </HeroImage>
  );
}
