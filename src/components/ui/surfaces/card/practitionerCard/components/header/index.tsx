import {
  Header,
  HeaderContent,
  HeaderTop,
  PractitionerAvatar,
  PractitionerName,
  ProfessionChip,
  Specialty,
} from './PractitionerCardHeader.Styles';

import type { Practitioner } from '@/src/types/practitioners/practitioner.types';

import { PRACTITIONER_PROFESSION_CONFIG } from '@/src/app/[locale]/(private)/dashboard/profil/practitioners/constants/practitionerProfession.constants';

interface PractitionerCardHeaderProps {
  practitioner: Practitioner;
}

export default function PractitionerCardHeader({
  practitioner,
}: PractitionerCardHeaderProps) {
  const professionConfig =
    PRACTITIONER_PROFESSION_CONFIG[
      practitioner.profession as keyof typeof PRACTITIONER_PROFESSION_CONFIG
    ];

  const ProfessionIcon = professionConfig?.icon;

  const backgroundColor = professionConfig?.background ?? '#EAF0EF';
  const color = professionConfig?.color ?? '#52616B';

  const initials = `${practitioner.firstName?.[0] ?? ''}${practitioner.lastName?.[0] ?? ''}`;

  return (
    <Header>
      <PractitionerAvatar
        backgroundColorConfig={backgroundColor}
        colorConfig={color}
      >
        {initials}
      </PractitionerAvatar>

      <HeaderContent>
        <HeaderTop>
          <PractitionerName variant="h6">
            {practitioner.firstName} {practitioner.lastName}
          </PractitionerName>

          <ProfessionChip
            label={professionConfig?.label ?? practitioner.profession}
            size="small"
            icon={ProfessionIcon ? <ProfessionIcon size={16} /> : undefined}
            backgroundColorConfig={backgroundColor}
            colorConfig={color}
          />
        </HeaderTop>

        <Specialty variant="body2" color="text.secondary">
          {practitioner.specialty}
        </Specialty>
      </HeaderContent>
    </Header>
  );
}
