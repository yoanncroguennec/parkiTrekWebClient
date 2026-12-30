import type { UserRole } from '@/src/constants/user/userRoles';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate: Date | null;
  phone: string | null;
  avatarUrl: string | null;
  bio: string | null;
  city: string | null;
  postalCode: string | null;
  role: UserRole;
  isActive: boolean;
  lastLoginAt: Date | null;
  preferredLanguage: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
