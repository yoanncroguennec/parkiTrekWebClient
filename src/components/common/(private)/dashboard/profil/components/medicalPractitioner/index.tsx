import { CardContainer } from '@/src/components/ui/containers';
import { PractitionerCard } from '@/src/components/ui/surfaces/card';
import { MdAdd, MdMedicalServices } from 'react-icons/md';
import { practitioners } from './data/practitioners.data';

const imgBgCard = '/assets/imgs/(private)/dashboard/profil/bgProfil.jpg';

export default function MedicalPractitioner() {
  return (
    <CardContainer
      cardMedia={imgBgCard}
      iconButton={MdAdd}
      hrefButton="/create/fiche"
      titleButtonAdd="Créer ma fiche soignant"
      iconTitle={MdMedicalServices}
      title="Mes fiches soignants"
    >
      {practitioners.map((practitioner) => (
        <PractitionerCard key={practitioner.id} practitioner={practitioner} />
      ))}
    </CardContainer>
  );
}
