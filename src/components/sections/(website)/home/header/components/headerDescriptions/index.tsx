import {
  IntroDescriptionLayout,
  AccentLine,
  DescriptionGroup,
  Description,
} from './HeaderDescriptions.Styles';

export default function HeaderDescriptions() {
  return (
    <IntroDescriptionLayout>
      <AccentLine aria-hidden="true" />

      <DescriptionGroup>
        <Description>
          Traverser la France et au-delà des frontières
          <br />
          à pied pour transformer chaque pas
          <br />
          en un message d&apos;espoir face à Parkinson.
        </Description>

        <Description>
          Une aventure humaine, sportive et engagée
          <br />
          pour sensibiliser, dépasser ses limites
          <br />
          et montrer que la maladie ne se résume pas à une personne.
        </Description>
      </DescriptionGroup>
    </IntroDescriptionLayout>
  );
}
