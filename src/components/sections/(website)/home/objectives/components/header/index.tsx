import { Eyebrow, HeaderContainer, IntroText, Title } from './Header.Styles';

export default function Header() {
  return (
    <HeaderContainer>
      <div>
        <Eyebrow className="objectives-eyebrow">
          PARKI TREK — NOS OBJECTIFS
        </Eyebrow>

        <Title>
          <span className="objectives-title-line">Trois axes.</span>

          <span className="objectives-title-line">Une même volonté.</span>
        </Title>
      </div>

      <IntroText className="objectives-intro">
        Transformer chaque pas en action, chaque effort en message et chaque
        rencontre en une nouvelle manière de parler de Parkinson.
      </IntroText>
    </HeaderContainer>
  );
}
