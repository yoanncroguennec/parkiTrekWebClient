import type { ReactNode } from 'react';

import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

interface SuperAdminLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export default async function SuperAdminLayout({
  children,
  params,
}: SuperAdminLayoutProps) {
  // Récupération de la langue
  const { locale } = await params;

  // Autorisation réservée au SUPER_ADMIN
  await requireUserProfile({
    locale,
    allowedRoles: ['SUPER_ADMIN'],
  });

  return <>{children}</>;
}
