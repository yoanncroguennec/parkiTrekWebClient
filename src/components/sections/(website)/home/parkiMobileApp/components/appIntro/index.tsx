'use client';

import {
  MdArrowForward,
  MdDirectionsWalk,
  MdMedication,
  MdPeople,
  MdRecordVoiceOver,
} from 'react-icons/md';

import { MiniFeature } from './components';

import {
  IntroContainer,
  IntroContent,
  IntroTitle,
  IntroTitleAccent,
  IntroDescription,
  IntroFeatures,
  IntroButton,
  IntroFooter,
} from './AppIntro.Styles';

export default function AppIntro() {
  return (
    <IntroContainer>
      <IntroContent>
        {/* =================================================
            TITLE
        ================================================= */}

        <IntroTitle className="parki-intro-element" component="h2">
          Votre allié
          <br />
          <IntroTitleAccent component="span">au quotidien</IntroTitleAccent>
        </IntroTitle>

        {/* =================================================
            DESCRIPTION
        ================================================= */}

        <IntroDescription className="parki-intro-element">
          Une application complète pensée pour accompagner les personnes vivant
          avec Parkinson au quotidien : santé, traitements, activités adaptées,
          exercices, rendez-vous, praticiens, informations et bien plus encore.
        </IntroDescription>

        {/* =================================================
            FEATURES
        ================================================= */}

        <IntroFeatures className="parki-intro-element">
          <MiniFeature icon={<MdMedication />} label="Traitements" />

          <MiniFeature icon={<MdDirectionsWalk />} label="Activités" />

          <MiniFeature icon={<MdPeople />} label="Praticiens" />

          <MiniFeature icon={<MdRecordVoiceOver />} label="Diction" />
        </IntroFeatures>

        {/* =================================================
            CTA
        ================================================= */}

        <IntroButton
          className="parki-intro-element"
          variant="contained"
          endIcon={<MdArrowForward />}
        >
          Découvrir l&apos;application
        </IntroButton>

        {/* =================================================
            FOOTER
        ================================================= */}

        <IntroFooter className="parki-intro-element">
          MIEUX VIVRE · BOUGER · PARTAGER · SE DÉPASSER
        </IntroFooter>
      </IntroContent>
    </IntroContainer>
  );
}
