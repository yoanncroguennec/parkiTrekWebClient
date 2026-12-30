import type { ReactNode } from 'react';

import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

import { SideBar } from '@/src/components/common/(private)/dashboard/profil/components';

import { ProtectedContainer, MainContent } from './ProtectedLayout.Styles';

interface ProtectedLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function ProtectedLayout({
  children,
  params,
}: ProtectedLayoutProps) {
  const { locale } = await params;

  await requireUserProfile({ locale });

  return (
    <ProtectedContainer>
      <SideBar />

      <MainContent component="main">{children}</MainContent>
    </ProtectedContainer>
  );
}
