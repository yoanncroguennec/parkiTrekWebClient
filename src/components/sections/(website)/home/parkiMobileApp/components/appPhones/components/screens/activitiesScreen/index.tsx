// COMPONENTS
import { ActivityItem } from './components';

// DATA
import { activities } from './data/activities.data';

// STYLES
import {
  Activities,
  ActivitiesFilters,
  ActivitiesScreenContainer,
  ActivitiesTitle,
  ActivitiesTitleAccent,
} from './ActivitiesScreen.Styles';

const filters = ['Tous', 'Cardio', 'Mobilité'];

export default function ActivitiesScreen() {
  return (
    <ActivitiesScreenContainer component="main" spacing={1.3}>
      <ActivitiesTitle component="h1">
        Choisissez
        <br />
        <ActivitiesTitleAccent component="span">
          votre activité
        </ActivitiesTitleAccent>
      </ActivitiesTitle>

      <ActivitiesFilters
        component="nav"
        aria-label="Filtrer les activités"
        spacing={0.5}
      >
        {filters.map((item, index) => (
          <Activities
            key={item}
            component="button"
            label={item}
            size="small"
            active={index === 0}
          />
        ))}
      </ActivitiesFilters>

      {activities.map((activity) => {
        const Icon = activity.icon;

        return (
          <ActivityItem
            key={activity.title}
            title={activity.title}
            subtitle={activity.subtitle}
            Icon={Icon}
            tag={activity.tag}
          />
        );
      })}
    </ActivitiesScreenContainer>
  );
}
