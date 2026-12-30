// COMPONENTS
import { OverviewInfoCard } from './components';
// ICONS
import { MdCalendarMonth, MdMedication } from 'react-icons/md';
// STYLES
import {
  DayItem,
  DaysRow,
  Greeting,
  GreetingAccent,
  OverviewRoot,
} from './Overview.Styles';

export default function Overview() {
  return (
    <OverviewRoot component="section">
      {/* GREETING */}
      <Greeting component="h1">
        Bonjour 👋
        <GreetingAccent component="span"> comment allez-vous ?</GreetingAccent>
      </Greeting>

      {/* DAYS */}
      <DaysRow component="nav" aria-label="Jours à venir">
        {['Lun 28', 'Mar 29', 'Mer 30'].map((day, index) => (
          <DayItem key={day} active={index === 0} component="span">
            {day}
          </DayItem>
        ))}
      </DaysRow>

      {/* CARTE MÉDICAMENT */}
      <OverviewInfoCard
        icon={<MdMedication />}
        color="#72C889"
        label="Prochain médicament"
        value="08:00"
        actionLabel="Marquer comme pris"
        onAction={() => {
          // Ajouter ici l'action de validation du médicament
        }}
      />

      {/* CARTE RENDEZ-VOUS */}
      <OverviewInfoCard
        icon={<MdCalendarMonth />}
        color="#6366f1"
        label="Prochain rendez-vous"
        value="14:30"
        description="Professionnel de santé"
      />
    </OverviewRoot>
  );
}
