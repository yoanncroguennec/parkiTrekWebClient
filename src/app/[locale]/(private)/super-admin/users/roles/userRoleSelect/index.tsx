'use client';

import { useState } from 'react';
import {
  Alert,
  Button,
  MenuItem,
  Select,
  Stack,
  Typography,
} from '@mui/material';

import type { Role } from '@/prisma/app/generated/prisma/enums';
import { updateUserRole } from '@/src/actions/user/user/update-user-role';

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
}

interface UserRoleSelectProps {
  users: UserOption[];
}

const roles = [
  { value: 'USER', label: 'Utilisateur' },
  { value: 'MODERATOR', label: 'Modérateur' },
  { value: 'ADMIN', label: 'Administrateur' },
  { value: 'SUPER_ADMIN', label: 'Super administrateur' },
] as const;

export default function UserRoleSelect({ users }: UserRoleSelectProps) {
  const [selectedUserId, setSelectedUserId] = useState('');
  const [role, setRole] = useState<Role | ''>('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const selectedUser = users.find((user) => user.id === selectedUserId);

  const handleUserChange = (userId: string) => {
    setSelectedUserId(userId);

    const user = users.find((item) => item.id === userId);
    setRole(user?.role ?? '');
    setMessage('');
  };

  const handleUpdate = async () => {
    if (!selectedUserId || !role) return;

    setLoading(true);
    setMessage('');

    try {
      const result = await updateUserRole(selectedUserId, role);

      if (!result.success) {
        throw new Error(result.message);
      }

      setMessage(result.message);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Une erreur est survenue.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h6" sx={{ fontWeight: 700, }}>
        Gestion des rôles utilisateurs
      </Typography>

      {/* Sélection de l'utilisateur */}
      <Select
        fullWidth
        displayEmpty
        value={selectedUserId}
        onChange={(event) => handleUserChange(event.target.value)}
      >
        <MenuItem value="" disabled>
          Sélectionner un utilisateur
        </MenuItem>

        {users.map((user) => (
          <MenuItem key={user.id} value={user.id}>
            {user.firstName} {user.lastName} — {user.email}
          </MenuItem>
        ))}
      </Select>

      {/* Sélection du rôle */}
      {selectedUser && (
        <>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              Utilisateur sélectionné
            </Typography>

            <Typography sx={{ fontWeight: 600 }}>
              {selectedUser.firstName} {selectedUser.lastName}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Rôle actuel : {selectedUser.role}
            </Typography>
          </Stack>

          <Select
            fullWidth
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
          >
            {roles.map((item) => (
              <MenuItem key={item.value} value={item.value}>
                {item.label}
              </MenuItem>
            ))}
          </Select>

          <Button
            variant="contained"
            onClick={handleUpdate}
            disabled={loading || role === selectedUser.role}
          >
            {loading ? 'Modification...' : 'Modifier le rôle'}
          </Button>
        </>
      )}

      {message && (
        <Alert severity={message.includes('succès') ? 'success' : 'error'}>
          {message}
        </Alert>
      )}
    </Stack>
  );
}
