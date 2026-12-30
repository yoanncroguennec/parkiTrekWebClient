import { prisma } from '@/src/libs/prisma/prisma';
import AuthPageClient from './AuthPage';
import { ContainerApp } from '@/src/components/common/layouts';

export default async function AuthPage() {
  const departments = await prisma.department.findMany({
    orderBy: {
      name: 'asc',
    },
    select: {
      id: true,
      name: true,
    },
  });

  return (
    <ContainerApp>
      <AuthPageClient departments={departments} />
    </ContainerApp>
  );
}
