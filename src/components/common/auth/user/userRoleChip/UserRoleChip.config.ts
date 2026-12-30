import { UserRole } from '@/src/constants/user/userRoles';

export const USER_ROLE_CONFIG: Record<
  UserRole,
  {
    label: string;
    bgColor: string;
    color: string;
  }
> = {
  USER: {
    label: 'Utilisateur',
    bgColor: '#008F83',
    color: '#FFF',
  },

  ADMIN: {
    label: 'Administrateur',
    bgColor: '#FCE8E8',
    color: '#C0392B',
  },

  MODERATOR: {
    label: 'Modérateur',
    bgColor: '#FFF0DB',
    color: '#B76E00',
  },

  SUPER_ADMIN: {
    label: 'Super administrateur',
    bgColor: '#EFE5FA',
    color: '#783CB5',
  },
};
