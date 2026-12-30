import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/prisma/app/generated/prisma/client';

// Éviter de créer plusieurs instances Prisma en développement
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Initialisation de l'adaptateur PostgreSQL
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

// Initialisation du client Prisma
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

// Mise en cache en développement
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
