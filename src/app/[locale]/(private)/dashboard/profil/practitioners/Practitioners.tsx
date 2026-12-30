'use client';

import { useMemo, useState } from 'react';

import {
  Box,
  Container,
  Grid,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import {
  MdSearch,
  MdMedicalServices,
  MdPeople,
  MdLocationOn,
} from 'react-icons/md';

import practitionersData from '@/src/data/practitioners/practitioners.parkinson.json';

import type {
  Practitioner,
  PractitionersData,
} from '@/src/types/practitioners/practitioner.types';

import PractitionerCard from '@/src/components/ui/surfaces/card/practitionerCard';

import { PRACTITIONER_PROFESSION_CONFIG } from './constants/practitionerProfession.constants';

const data = practitionersData as PractitionersData;

export default function Practitioners() {
  const [search, setSearch] = useState('');
  const [profession, setProfession] = useState('ALL');

  const practitioners = data.practitioners;

  const filteredPractitioners = useMemo(() => {
    return practitioners.filter((practitioner: Practitioner) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        practitioner.firstName,
        practitioner.lastName,
        practitioner.profession,
        practitioner.specialty,
        practitioner.city,
        practitioner.postalCode,
      ]
        .join(' ')
        .toLowerCase()
        .includes(searchValue);

      const matchesProfession =
        profession === 'ALL' || practitioner.profession === profession;

      return matchesSearch && matchesProfession;
    });
  }, [practitioners, search, profession]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F7F9F7',
        py: { xs: 4, md: 7 },
      }}
    >
      <Container maxWidth="xl">
        {/* HERO */}
        <Stack spacing={3} sx={{ mb: 5 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '12px',
                bgcolor: '#E4F4EF',
                display: 'grid',
                placeItems: 'center',
                color: '#16836F',
              }}
            >
              <MdMedicalServices size={22} />
            </Box>

            <Typography
              variant="overline"
              fontWeight={800}
              color="#16836F"
              letterSpacing={2}
            >
              PARKI TREK · ANNUAIRE
            </Typography>
          </Stack>

          <Typography
            variant="h3"
            fontWeight={900}
            sx={{
              maxWidth: 750,
              fontSize: { xs: '2.1rem', md: '3.5rem' },
              letterSpacing: '-1.5px',
              lineHeight: 1.15,
              color: '#18352D',
            }}
          >
            Les bons professionnels,
            <Box component="span" sx={{ color: '#16836F' }}>
              {' '}
              au bon endroit.
            </Box>
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ maxWidth: 650, lineHeight: 1.8 }}
          >
            Retrouvez des professionnels de santé et des spécialistes
            susceptibles de vous accompagner dans votre parcours avec la maladie
            de Parkinson.
          </Typography>

          {/* STATS */}
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: '16px',
                border: '1px solid #E5ECE7',
                minWidth: 145,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <MdPeople color="#16836F" size={22} />
                <Typography fontSize={24} fontWeight={900}>
                  {practitioners.length}
                </Typography>
              </Stack>
              <Typography variant="caption" color="text.secondary">
                Professionnels
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: '16px',
                border: '1px solid #E5ECE7',
                minWidth: 145,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <MdLocationOn color="#16836F" size={22} />
                <Typography fontSize={24} fontWeight={900}>
                  {new Set(practitioners.map((p) => p.city)).size}
                </Typography>
              </Stack>
              <Typography variant="caption" color="text.secondary">
                Villes couvertes
              </Typography>
            </Paper>
          </Stack>
        </Stack>

        {/* SEARCH AND FILTER */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, md: 2.5 },
            mb: 4,
            borderRadius: '20px',
            border: '1px solid #E5ECE7',
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8 }}>
              <TextField
                fullWidth
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un nom, une spécialité ou une ville..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MdSearch size={22} color="#16836F" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                select
                fullWidth
                value={profession}
                onChange={(event) => setProfession(event.target.value)}
                label="Toutes les professions"
              >
                <MenuItem value="ALL">Toutes les professions</MenuItem>

                {Object.keys(PRACTITIONER_PROFESSION_CONFIG).map((key) => (
                  <MenuItem key={key} value={key}>
                    {
                      PRACTITIONER_PROFESSION_CONFIG[
                        key as keyof typeof PRACTITIONER_PROFESSION_CONFIG
                      ].label
                    }
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Paper>

        {/* RESULTS */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={900} color="#18352D">
              Professionnels référencés
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {filteredPractitioners.length} résultat(s)
            </Typography>
          </Box>
        </Stack>

        <Grid container spacing={3}>
          {filteredPractitioners.map((practitioner) => (
            <Grid key={practitioner.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <PractitionerCard practitioner={practitioner} />
            </Grid>
          ))}
        </Grid>

        {filteredPractitioners.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: 'center',
              borderRadius: '20px',
              border: '1px solid #E5ECE7',
            }}
          >
            <MdSearch size={42} color="#AAB8B0" />

            <Typography variant="h6" fontWeight={800} sx={{ mt: 2 }}>
              Aucun professionnel trouvé
            </Typography>

            <Typography color="text.secondary">
              Essayez une autre recherche ou modifiez le filtre.
            </Typography>
          </Paper>
        )}
      </Container>
    </Box>
  );
}
