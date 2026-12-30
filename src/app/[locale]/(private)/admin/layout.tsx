import type { ReactNode } from 'react';
import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

interface AdminLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function AdminLayout({
  children,
  params,
}: AdminLayoutProps) {
  const { locale } = await params;

  await requireUserProfile({
    locale,
    allowedRoles: ['ADMIN', 'SUPER_ADMIN'],
  });

  return <>{children}</>;
}
