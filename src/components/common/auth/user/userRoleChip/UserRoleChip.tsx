import { FaRibbon } from 'react-icons/fa';

import { UserRole } from '@/src/constants/user/userRoles';
import { USER_ROLE_CONFIG } from './UserRoleChip.config';
import { RoleChip } from './UserRoleChip.Styles';

interface UserRoleChipProps {
  role: UserRole;
}

export default function UserRoleChip({ role }: UserRoleChipProps) {
  const config = USER_ROLE_CONFIG[role];

  return (
    <RoleChip
      icon={<FaRibbon />}
      label={config.label}
      colorConfig={config.color}
      backgroundConfig={config.bgColor}
    />
  );
}
