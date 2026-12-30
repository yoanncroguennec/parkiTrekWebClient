import { ObjectivesContainer } from './ObjectivesSection.Styles';
import { objectives } from './data/objectives.data';
import { Header, Objectives } from './components';

export default function ObjectivesSection() {
  return (
    <ObjectivesContainer>
      <Header />

      <Objectives objectives={objectives} />
    </ObjectivesContainer>
  );
}
