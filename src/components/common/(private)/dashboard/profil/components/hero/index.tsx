'use client';

import { Typography } from '@mui/material';
import { MdDelete, MdEdit } from 'react-icons/md';

import {
  HeroSection,
  LogoutContainer,
  Content,
  UserInfo,
  UserAvatarContainer,
  UserAvatar,
  AvatarEditLink,
  AvatarEditButton,
  UserDetails,
  HeroTitle,
  HeroDescription,
  Actions,
  EditButton,
  DeleteButton,
  ActionLink,
} from './Hero.Styles';

import LogoutButton from '@/src/components/common/auth/logoutButton';
import { Link } from '@/i18n/navigation';
import { UserRoleChip } from '@/src/components/common/auth/user/userRoleChip';

import type { UserProfile } from '@/src/types/auth/user/profile.types';

type HeroProps = {
  profile: UserProfile;
};

export default function Hero({ profile }: HeroProps) {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const initials = `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`;

  return (
    <HeroSection>
      <LogoutContainer>
        <LogoutButton />
      </LogoutContainer>

      <Content>
        <UserInfo>
          <UserAvatarContainer>
            <UserAvatar src={profile.avatarUrl ?? undefined} alt={fullName}>
              {initials}
            </UserAvatar>

            <AvatarEditLink href="/dashboard/profil/edit">
              <AvatarEditButton
                aria-label="Modifier la photo de profil"
                size="small"
              >
                <MdEdit />
              </AvatarEditButton>
            </AvatarEditLink>
          </UserAvatarContainer>

          <UserDetails>
            <HeroTitle variant="h4">Bonjour, {profile.firstName} !</HeroTitle>

            <HeroDescription>
              Bienvenue dans votre espace personnel.
            </HeroDescription>

            <UserRoleChip role={profile.role} />
          </UserDetails>
        </UserInfo>

        <Actions>
          <EditButton variant="contained" startIcon={<MdEdit size={24} />}>
            <ActionLink href="/dashboard/profil/edit">
              Modifier le profil
            </ActionLink>
          </EditButton>

          <DeleteButton variant="contained" startIcon={<MdDelete size={24} />}>
            <ActionLink href="#">Supprimer le profil</ActionLink>
          </DeleteButton>
        </Actions>
      </Content>
    </HeroSection>
  );
}
