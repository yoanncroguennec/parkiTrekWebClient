import { useMediaQuery, useTheme } from '@mui/material';
// COMPONENTS
import {
  GallerySelection_Desktop,
  GallerySelection_Mobile,
} from './components';
// ICONS
import { LuMountainSnow } from 'react-icons/lu';
// STYLES
import {
  Section,
  Eyebrow,
  Heading,
  Description,
  HeadingDivider,
  DividerLine,
} from './GallerySelection.Styles';

export default function GallerySelection() {
  // RESPONSIVE
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Section>
      <Eyebrow variant="h6" gutterBottom>
        CHOISISEZ VOTRE EXPÉRIENCE
      </Eyebrow>

      <Heading variant="h4" gutterBottom>
        DÉCOUVREZ
      </Heading>

      <HeadingDivider>
        <DividerLine />
        <LuMountainSnow size={40} style={{ margin: '0 20px' }} />
        <DividerLine />
      </HeadingDivider>

      <Description variant="h6" gutterBottom>
        DES RÉCITS VISUELS AUX SOMMETS DU COMBAT DE LA MALADIE DE PARKINSON
      </Description>

      {isDesktop ? <GallerySelection_Desktop /> : <GallerySelection_Mobile />}
    </Section>
  );
}
