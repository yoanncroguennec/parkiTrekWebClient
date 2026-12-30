'use client';

import { useId, useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';

import type { PopoverOrigin } from '@mui/material';

import { HiOutlineDotsVertical } from 'react-icons/hi';

// STYLES
import {
  PrimaryDropdownButton,
  PrimaryDropdownMenuContainer,
  PrimaryDropdownMenuItem,
} from './PrimaryMoreOptionsMenu.Styles';

/* =========================================================
   TYPES
========================================================= */

export interface MoreOptionsMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;

  onClick: () => void;

  disabled?: boolean;
  danger?: boolean;
  dividerBefore?: boolean;
}

interface PrimaryMoreOptionsMenuProps {
  items: MoreOptionsMenuItem[];

  icon?: ReactNode;
  ariaLabel?: string;

  anchorOrigin?: PopoverOrigin;
  transformOrigin?: PopoverOrigin;

  stopPropagation?: boolean;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function PrimaryMoreOptionsMenu({
  items,
  icon = <HiOutlineDotsVertical color="#F00" />,
  ariaLabel = 'Options',

  anchorOrigin = {
    vertical: 'bottom',
    horizontal: 'right',
  },

  transformOrigin = {
    vertical: 'top',
    horizontal: 'right',
  },

  stopPropagation = true,
}: PrimaryMoreOptionsMenuProps) {
  // ID
  const menuId = useId();

  // STATE
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isMenuOpen = Boolean(anchorEl);

  /* =========================================================
     MENU HANDLERS
  ========================================================= */

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    if (stopPropagation) {
      event.stopPropagation();
    }

    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: () => void) => {
    handleMenuClose();
    action();
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <>
      {/* MENU BUTTON */}

      <PrimaryDropdownButton
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="true"
        aria-expanded={isMenuOpen}
        aria-controls={isMenuOpen ? menuId : undefined}
        onClick={handleMenuOpen}
      >
        {icon}
      </PrimaryDropdownButton>

      {/* DROPDOWN MENU */}

      <PrimaryDropdownMenuContainer
        id={menuId}
        anchorEl={anchorEl}
        open={isMenuOpen}
        onClose={handleMenuClose}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
        onClick={(event) => {
          if (stopPropagation) {
            event.stopPropagation();
          }
        }}
      >
        {items.map((item) => (
          <PrimaryDropdownMenuItem
            key={item.id}
            disabled={item.disabled}
            className={item.danger ? 'danger-item' : ''}
            divider={item.dividerBefore}
            onClick={(event) => {
              if (stopPropagation) {
                event.stopPropagation();
              }

              handleAction(item.onClick);
            }}
          >
            {item.icon && <span className="menu-icon">{item.icon}</span>}

            <span>{item.label}</span>
          </PrimaryDropdownMenuItem>
        ))}
      </PrimaryDropdownMenuContainer>
    </>
  );
}
