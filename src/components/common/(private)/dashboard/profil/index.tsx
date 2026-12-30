'use client';

import { ProfilContainer, ProfilGrid, ProfilGridItem } from './Profil.Styles';

// COMPONENTS
import { AboutMe, Events, Hero, MedicalPractitioner } from './components';

// TYPES
import type { UserProfile } from '@/src/types/auth/user/profile.types';

interface ProfilProps {
  profile: UserProfile;
}

export default function Profil({ profile }: ProfilProps) {
  return (
    <ProfilContainer>
      <Hero profile={profile} />

      <ProfilGrid>
        <ProfilGridItem>
          <AboutMe profile={profile} />
        </ProfilGridItem>

        <ProfilGridItem>
          <Events />
        </ProfilGridItem>

        <ProfilGridItem>
          <MedicalPractitioner />
        </ProfilGridItem>
      </ProfilGrid>
    </ProfilContainer>
  );
}
