import { Box, Grid, Paper, Typography } from '@mui/material';

import { prisma } from '@/src/libs/prisma/prisma';
import { requireUserProfile } from '@/src/libs/auth/require-user-profile';

interface DashboardProps {
  params: Promise<{ locale: string }>;
}

export default async function SuperAdminDashboard({ params }: DashboardProps) {
  const { locale } = await params;

  await requireUserProfile({
    locale,
    allowedRoles: ['SUPER_ADMIN'],
  });

  const [totalUsers, totalAdmins, totalPractitioners, totalEvents] =
    await Promise.all([
      prisma.user.count({ where: { deletedAt: null } }),
      prisma.user.count({
        where: {
          role: 'ADMIN',
          deletedAt: null,
        },
      }),
      prisma.medicalPractitioner.count(),
      prisma.event.count(),
    ]);

  const stats = [
    { label: 'Utilisateurs', value: totalUsers },
    { label: 'Administrateurs', value: totalAdmins },
    { label: 'Praticiens', value: totalPractitioners },
    { label: 'Événements', value: totalEvents },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Super Administration
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid key={stat.label} size={{ xs: 12, sm: 6, md: 3 }}>
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary">{stat.label}</Typography>

      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {stat.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
