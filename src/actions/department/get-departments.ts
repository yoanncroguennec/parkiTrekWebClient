'use server';

import { prisma } from '@/src/libs/prisma/prisma';

export async function getDepartments() {
  try {
    const departments = await prisma.department.findMany({
      orderBy: {
        name: 'asc',
      },
      select: {
        id: true,
        name: true,
      },
    });

    return {
      success: true,
      data: departments,
    };
  } catch (error) {
    console.error('Erreur récupération départements :', error);

    return {
      success: false,
      data: [],
    };
  }
}
