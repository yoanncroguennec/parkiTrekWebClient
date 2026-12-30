import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// COMPONENTS
import {
  HeaderActions,
  HeaderDescriptions,
  HeaderMessage,
  Logo,
} from './components';
// STYLES
import { Header, Content, Tagline } from './HeaderSection.Styles';

gsap.registerPlugin(ScrollTrigger);

export default function HeaderSection() {
  return (
    <Header>
      <Content>
        <Logo />

        {/* =================================================
            TAGLINE
        ================================================= */}

        <Tagline gutterBottom>
          Marcher
          <br />
          pour avancer
        </Tagline>

        <HeaderDescriptions />

        <HeaderActions />
      </Content>

      {/* ===================================================
          MESSAGE DROITE
      =================================================== */}

      <HeaderMessage />
    </Header>
  );
}
