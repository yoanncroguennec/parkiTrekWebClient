import { InputAdornment, TextField } from '@mui/material';
import React from 'react';
import { Controller } from 'react-hook-form';
import { BsBuildingFill } from 'react-icons/bs';
import { IoTextOutline } from 'react-icons/io5';
import { MdMailOutline } from 'react-icons/md';
import { TiPhoneOutline, TiPinOutline } from 'react-icons/ti';

export default function ProfessionalRegisterForm() {
  return (
    <div>
      {/* company name */}
      <Controller
        name="companyName"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Nom de votre entreprise"
            fullWidth
            error={!!errors.companyName}
            helperText={errors.companyName?.message}
            placeholder="Bertrand"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <BsBuildingFill />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />
      {/* Email */}
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="email"
            label="Adresse email"
            autoComplete="email"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            placeholder="exemple@email.com"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <MdMailOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Numéro de téléphone"
            fullWidth
            error={!!errors.phone}
            helperText={errors.pone?.message}
            placeholder="07*********"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <TiPhoneOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Controller
        name="website"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Site internet"
            fullWidth
            error={!!errors.website}
            helperText={errors.website?.message}
            placeholder="https://www.votre-site-internet.com"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <TiPhoneOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Controller
        name="adress"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Adresse Postale"
            fullWidth
            error={!!errors.adresse}
            helperText={errors.adress?.message}
            placeholder="40 rue Rivoli"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <TiPinOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />
      <Controller
        name="city"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Paris"
            fullWidth
            error={!!errors.city}
            helperText={errors.city?.message}
            placeholder="Paris"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <TiPinOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Controller
        name="postCode"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Code postal"
            fullWidth
            error={!!errors.postCode}
            helperText={errors.postCode?.message}
            placeholder="75000"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <TiPinOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />

      <Controller
        name="bio"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Numéro de téléphone"
            fullWidth
            error={!!errors.bio}
            helperText={errors.bio?.message}
            multiline
            minRows={3}
            maxRows={6}
            inputProps={{ maxLength: 500 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IoTextOutline />
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
      />
    </div>
  );
}
