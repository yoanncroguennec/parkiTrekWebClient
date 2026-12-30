'use client';

import { useState } from 'react';

import { Alert, InputAdornment, Stack, TextField } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { BsBuildingFill } from 'react-icons/bs';
import { IoTextOutline } from 'react-icons/io5';
import { MdMailOutline } from 'react-icons/md';
import { TiPhoneOutline, TiPinOutline } from 'react-icons/ti';
import { ProfessionalRegisterFormData } from '@/src/schemas/create/professionalRegister-form';

export default function ProfessionalRegisterForm() {
    const [success, setSuccess] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string>('');
    const [errorMessage, setErrorMessage] = useState<string>('');

      // Récupération des fonctions du formulaire parent
      const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
      } = useFormContext<ProfessionalRegisterFormData>();
    
      // Fonction appelée uniquement si le formulaire est valide
      async function onSubmit(data: ProfessionalRegisterFormData) {
        setSuccess(false);
        setSuccessMessage('');
        setErrorMessage('');
    
        try {
          // const result = await professionalRegister(data);
    
          // if (!result.success) {
          //   setErrorMessage(result.message);
          //   return;
          // }
    
          // setSuccess(true);
          // setSuccessMessage(result.message);
        } catch (error) {
          console.error('Erreur inscription :', error);
    
          setErrorMessage("Une erreur est survenue lors de l'inscription.");
        }
      }
    
      function clearMessages() {
        setErrorMessage('');
        setSuccess(false);
        setSuccessMessage('');
      }

  return (
    <Stack
    spacing={3}
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', maxWidth: 500, mx: 'auto' }}
    >
        {success && <Alert severity="success">{successMessage}</Alert>}

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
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
    </Stack>
  );
}
