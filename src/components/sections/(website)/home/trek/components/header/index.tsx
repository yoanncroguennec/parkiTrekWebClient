import { Dispatch, SetStateAction } from 'react';
import { MdArrowBackIosNew, MdArrowForwardIos } from 'react-icons/md';
import {
  JourneyDescription,
  JourneyTitle,
  TrekHeader,
  TrekNavButton,
  TrekNavigation,
} from './Header.Styles';
import { countries, CountryMap } from '../trekMap/data/TrekMap.data';

type Props = {
  currentCountry: CountryMap;
  setCurrentIndex: Dispatch<SetStateAction<number>>;
};

export default function Header({ currentCountry, setCurrentIndex }: Props) {
  function handlePrevious() {
    setCurrentIndex((current) =>
      current === 0 ? countries.length - 1 : current - 1,
    );
  }

  function handleNext() {
    setCurrentIndex((current) =>
      current === countries.length - 1 ? 0 : current + 1,
    );
  }

  const article = /^[AEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜ]/i.test(currentCountry.name)
    ? "L'"
    : 'LA ';

  return (
    <TrekHeader>
      <JourneyTitle component="h2">
        TRAVERSER
        <br />
        {article + currentCountry.name}
        <br />À PIED.
      </JourneyTitle>

      <JourneyDescription>
        Des kilomètres sous mes pas.
        <br />
        Des rencontres au détour du chemin.
        <br />
        Des histoires qui se dessinent,
        <br />
        Une aventure après l&apos;autre.
      </JourneyDescription>

      {/* ===================================================
            NAVIGATION PAYS
        =================================================== */}

      <TrekNavigation>
        <TrekNavButton
          type="button"
          aria-label="Pays précédent"
          onClick={handlePrevious}
        >
          <MdArrowBackIosNew />
        </TrekNavButton>

        <TrekNavButton
          type="button"
          aria-label="Pays suivant"
          onClick={handleNext}
        >
          <MdArrowForwardIos />
        </TrekNavButton>
      </TrekNavigation>
    </TrekHeader>
  );
}
