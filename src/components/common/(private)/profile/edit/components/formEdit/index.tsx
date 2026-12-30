import { Controller } from 'react-hook-form';

import type { Control, FieldErrors, UseFormRegister } from 'react-hook-form';

import {
  Box,
  Stack,
  TextField,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
} from '@mui/material';

import { z } from 'zod';
import { profileSchema } from '@/src/schemas/auth/profile-schema';

type FormValues = z.input<typeof profileSchema>;
type FormOutput = z.output<typeof profileSchema>;

interface FormEditProps {
  profile: {
    firstName: string;
    lastName: string;
    email: string;
    birthDate: string | null;
    phone: string | null;
    bio: string | null;
    city: string | null;
    postalCode: string | null;
    nameDepartmentId: string;
    avatarUrl: string | null;
  };

  departments: {
    id: string;
    name: string;
  }[];

  register: UseFormRegister<FormValues>;
  control: Control<FormValues, undefined, FormOutput>;
  errors: FieldErrors<FormValues>;
}

export default function FormEdit({
  profile,
  departments,
  register,
  control,
  errors,
}: FormEditProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: {
          xs: '1fr',
          md: 'repeat(2, 1fr)',
        },
      }}
    >
      {/* Prénom */}
      <TextField
        label="Prénom"
        fullWidth
        {...register('firstName')}
        error={!!errors.firstName}
        helperText={errors.firstName?.message}
      />

      {/* Nom */}
      <TextField
        label="Nom"
        fullWidth
        {...register('lastName')}
        error={!!errors.lastName}
        helperText={errors.lastName?.message}
      />

      {/* Email */}
      <TextField
        label="Adresse e-mail"
        type="email"
        value={profile.email}
        fullWidth
        disabled
      />

      {/* Date de naissance */}
      <Stack spacing={1}>
        <Typography
          component="label"
          htmlFor="birthDate"
          variant="body2"
          fontWeight={500}
        >
          Date de naissance
        </Typography>

        <TextField
          id="birthDate"
          type="date"
          fullWidth
          {...register('birthDate')}
          error={!!errors.birthDate}
          helperText={errors.birthDate?.message}
        />
      </Stack>

      {/* Téléphone */}
      <TextField
        label="Téléphone"
        fullWidth
        {...register('phone')}
        error={!!errors.phone}
        helperText={errors.phone?.message}
      />

      {/* Ville */}
      <TextField
        label="Ville"
        fullWidth
        {...register('city')}
        error={!!errors.city}
        helperText={errors.city?.message}
      />

      {/* Code postal */}
      <TextField
        label="Code postal"
        fullWidth
        {...register('postalCode')}
        error={!!errors.postalCode}
        helperText={errors.postalCode?.message}
      />

      {/* Département */}
      <Controller
        name="nameDepartmentId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.nameDepartmentId}>
            <InputLabel id="department-label">Département</InputLabel>

            <Select
              {...field}
              labelId="department-label"
              label="Département"
              value={field.value ?? ''}
              MenuProps={{
                slotProps: {
                  paper: {
                    sx: {
                      maxHeight: 300,
                    },
                  },
                },
              }}
            >
              {departments.map((department) => (
                <MenuItem key={department.id} value={department.id}>
                  {department.id} - {department.name}
                </MenuItem>
              ))}
            </Select>

            <FormHelperText>{errors.nameDepartmentId?.message}</FormHelperText>
          </FormControl>
        )}
      />
    </Box>
  );
}
