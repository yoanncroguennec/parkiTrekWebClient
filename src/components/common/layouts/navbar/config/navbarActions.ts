// ICONS
import {
  type IconType,
  MdOutlineSettings,
  MdOutlineShoppingCart,
  RxHamburgerMenu,
} from '@/src/constants/icons';
import { LuUser } from 'react-icons/lu';

export interface NavbarAction {
  id: string;
  icon: IconType;
  href?: string;
  onClick?: () => void;
}

interface CreateNavbarActionsProps {
  locale: string;
  isAuthenticated: boolean;
  onAccessibilityOpen: () => void;
  onMenuOpen: () => void;
}

export function createNavbarActions({
  locale,
  isAuthenticated,
  onAccessibilityOpen,
  onMenuOpen,
}: CreateNavbarActionsProps): NavbarAction[] {
  return [
    {
      id: 'shop',
      icon: MdOutlineShoppingCart,
      href: `/${locale}/shop`,
    },
    {
      id: 'login',
      icon: LuUser,
      href: `/${locale}/${isAuthenticated ? 'dashboard' : 'auth'}`,
    },
    {
      id: 'settings',
      icon: MdOutlineSettings,
      onClick: onAccessibilityOpen,
    },
    {
      id: 'menu',
      icon: RxHamburgerMenu,
      onClick: onMenuOpen,
    },
  ];
}
