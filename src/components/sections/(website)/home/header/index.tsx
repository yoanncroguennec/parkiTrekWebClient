import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// COMPONENTS
import {
  HeaderActions,
  HeaderDescriptions,
  HeaderMessageRight,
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

        <Tagline gutterBottom>
          Marcher
          <br />
          pour avancer
        </Tagline>

        <HeaderDescriptions />

        <HeaderActions />
      </Content>

      <HeaderMessageRight />
    </Header>
  );
}
