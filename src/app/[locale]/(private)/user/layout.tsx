import type { ReactNode } from 'react';
import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

interface UserLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function UserLayout({
  children,
  params,
}: UserLayoutProps) {
  const { locale } = await params;

  await requireUserProfile({
    locale,
    allowedRoles: ['USER'],
  });

  return <>{children}</>;
}
