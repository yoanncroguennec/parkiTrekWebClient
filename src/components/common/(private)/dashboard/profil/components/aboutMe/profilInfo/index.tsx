import type { ReactNode } from 'react';

import {
  ProfileInfoContainer,
  ProfileInfoIcon,
  ProfileInfoContent,
  ProfileInfoLabel,
  ProfileInfoValue,
} from './ProfileInfo.Styles';

interface ProfileInfoProps {
  icon: ReactNode;
  label?: string;
  value?: string | null;
}

export default function ProfileInfo({ icon, label, value }: ProfileInfoProps) {
  return (
    <ProfileInfoContainer>
      <ProfileInfoIcon>{icon}</ProfileInfoIcon>

      <ProfileInfoContent>
        {label && <ProfileInfoLabel>{label}</ProfileInfoLabel>}

        <ProfileInfoValue>{value || 'Non renseigné'}</ProfileInfoValue>
      </ProfileInfoContent>
    </ProfileInfoContainer>
  );
}
