'use client';

import { InputBase, Tooltip } from '@mui/material';
// ICONS
import {
  HiOutlineBell,
  HiOutlineChevronDown,
  HiOutlineSearch,
  HiOutlineSun,
} from 'react-icons/hi';
// STYLES
import {
  GreetingContainer,
  GreetingTitle,
  TopbarContainer,
  TopbarActions,
  SearchContainer,
  ThemeButton,
  NotificationContainer,
  NotificationButton,
  NotificationBadge,
  UserAvatar,
} from './Topbar_FileExplorer.Styles';

export default function Topbar_FileExplorer() {
  return (
    <TopbarContainer>
      <GreetingContainer>
        <GreetingTitle>
          Bonjour <span>explorateur !</span>
        </GreetingTitle>
      </GreetingContainer>

      <TopbarActions>
        {/* Search */}
        <SearchContainer>
          <HiOutlineSearch />

          <InputBase
            placeholder="Rechercher un fichier ou dossier..."
            fullWidth
          />
        </SearchContainer>

        {/* Theme */}
        <Tooltip title="Thème">
          <ThemeButton>
            <HiOutlineSun />
          </ThemeButton>
        </Tooltip>

        {/* Notifications */}
        <Tooltip title="Notifications">
          <NotificationContainer>
            <NotificationButton>
              <HiOutlineBell />
            </NotificationButton>

            <NotificationBadge />
          </NotificationContainer>
        </Tooltip>

        {/* User */}
        <UserAvatar>INVITÉ</UserAvatar>

        <HiOutlineChevronDown />
      </TopbarActions>
    </TopbarContainer>
  );
}
