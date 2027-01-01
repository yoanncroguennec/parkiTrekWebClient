import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
} from '@mui/material';

import { prisma } from '@/src/libs/prisma/prisma';
import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

interface UsersPageProps {
  params: Promise<{ locale: string }>;
}

export default async function UsersPage({ params }: UsersPageProps) {
  const { locale } = await params;

  // Vérification des droits administrateur
  await requireUserProfile({
    locale,
    allowedRoles: ['SUPER_ADMIN'],
  });

  // Récupération des utilisateurs depuis Prisma
  const users = await prisma.user.findMany({
    where: {
      deletedAt: null,
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">
        Gestion des utilisateurs
      </Typography>

      <Typography color="text.secondary" sx={{ marginBottom: 3, }}>
        Retrouvez et gérez les comptes utilisateurs de Parki Trek.
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {users.length}
        </Typography>
        <Typography color="text.secondary">Utilisateurs enregistrés</Typography>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Rôle</TableCell>
              <TableCell>Statut</TableCell>
              <TableCell>Date d&apos;inscription</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id} hover>
                <TableCell>
                  {user.firstName} {user.lastName}
                </TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>
                  <Chip label={user.role} size="small" />
                </TableCell>

                <TableCell>
                  <Chip
                    label={user.isActive ? 'Actif' : 'Inactif'}
                    color={user.isActive ? 'success' : 'default'}
                    size="small"
                  />
                </TableCell>

                <TableCell>
                  {new Intl.DateTimeFormat('fr-FR').format(user.createdAt)}
                </TableCell>
              </TableRow>
            ))}

            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Aucun utilisateur enregistré.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
