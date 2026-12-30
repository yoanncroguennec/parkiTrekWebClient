import { Box, Chip, Divider, Typography } from '@mui/material';

import {
  MdCalendarMonth,
  MdEmail,
  MdLocationOn,
  MdPersonOutline,
  MdPhone,
  MdShield,
} from 'react-icons/md';

import type { UserProfile } from '@/src/types/auth/user/profile.types';

import ProfileInfo from './profilInfo';

import { CardContainer } from '@/src/components/ui/containers';

import {
  AboutDescription,
  InfoPaper,
  InfoList,
  InfoDivider,
  SecurityPaper,
  SecurityHeader,
  SecurityTitle,
  SecurityGrid,
  SecurityItem,
} from './AboutMe.Styles';

const imgBgCard = '/assets/imgs/(private)/dashboard/profil/bgProfil.jpg';

type AboutMeProps = {
  profile: UserProfile;
};

export default function AboutMe({ profile }: AboutMeProps) {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(profile.createdAt);

  const location =
    [profile.postalCode, profile.city, profile.department?.name]
      .filter(Boolean)
      .join(', ') || 'Non renseignée';

  return (
    <CardContainer
      cardMedia={imgBgCard}
      iconButton={undefined}
      titleButtonAdd="Modifier le profil"
      hrefButton="/dashboard/profil/edit"
      iconTitle={MdPersonOutline}
      title="À propos de moi"
    >
      <AboutDescription>{profile.bio}</AboutDescription>

      {/* INFORMATIONS PERSONNELLES */}
      <InfoPaper elevation={1}>
        <InfoList>
          <ProfileInfo icon={<MdPersonOutline />} value={fullName} />

          <InfoDivider />

          <ProfileInfo icon={<MdPhone />} value={profile.phone} />

          <InfoDivider />

          <ProfileInfo icon={<MdEmail />} value={profile.email} />

          <InfoDivider />

          <ProfileInfo
            icon={<MdLocationOn />}
            label="Localisation"
            value={location}
          />

          <InfoDivider />

          <ProfileInfo
            icon={<MdCalendarMonth />}
            label="Date d'inscription"
            value={formattedDate}
          />
        </InfoList>
      </InfoPaper>

      {/* SÉCURITÉ DU COMPTE */}
      <SecurityPaper elevation={1}>
        <SecurityHeader>
          <MdShield size={23} color="#426B4A" />

          <SecurityTitle>Sécurité du compte</SecurityTitle>
        </SecurityHeader>

        <SecurityGrid>
          <SecurityItem>
            <Typography color="text.secondary" variant="body2">
              Authentification
            </Typography>

            <Chip label="Connecté" color="success" size="small" />
          </SecurityItem>

          <SecurityItem>
            <Typography color="text.secondary" variant="body2">
              Compte
            </Typography>

            <Chip
              label={profile.isActive ? 'Actif' : 'Inactif'}
              color={profile.isActive ? 'success' : 'default'}
              size="small"
            />
          </SecurityItem>
        </SecurityGrid>
      </SecurityPaper>
    </CardContainer>
  );
}
