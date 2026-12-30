'use client';

import IconButton from '@mui/material/IconButton';
// PROVIDERS
import { useThemeMode } from '@/src/providers/styles/ThemeProvider';
// ICONS
import { CiCloudSun, FaMoon } from '@/src/constants/icons';

export default function ThemeSwitcher() {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <IconButton onClick={toggleTheme}>
      {mode === 'dark' ? <CiCloudSun /> : <FaMoon />}
    </IconButton>
  );
}
