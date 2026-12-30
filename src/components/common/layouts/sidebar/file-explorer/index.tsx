'use client';

import { HiOutlineChevronDown, HiOutlinePlus } from 'react-icons/hi';

// COMPONENTS
import { SidebarBottom, SidebarLogo, SidebarNavigation } from './components';

// STYLES
import { NewButton, SidebarContainer } from './sidebar_FileExplorer.Styles';

interface SidebarFileExplorerProps {
  admin: boolean;
}

export default function Sidebar_FileExplorer({
  admin,
}: SidebarFileExplorerProps) {
  return (
    <SidebarContainer>
      {/* LOGO */}

      <SidebarLogo />

      {/* NEW BUTTON */}

      {admin && (
        <NewButton
          fullWidth
          startIcon={<HiOutlinePlus />}
          endIcon={<HiOutlineChevronDown />}
        >
          NOUVEAU
        </NewButton>
      )}

      {/* NAVIGATION */}

      <SidebarNavigation />

      {/* BOTTOM */}

      <SidebarBottom />
    </SidebarContainer>
  );
}
