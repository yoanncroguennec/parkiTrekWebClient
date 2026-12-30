'use client';

import { usePathname } from 'next/navigation';

import NavItem from './navItem';

import { HiOutlineStar, HiOutlineTrash } from 'react-icons/hi';
import { LuUsers } from 'react-icons/lu';

import {
  NavigationContainer,
  NavigationDivider,
} from './SidebarNavigation.Styles';

import { navItems } from '../../data';

interface SidebarNavigationProps {
  admin?: boolean;
}

export default function SidebarNavigation({
  admin = false,
}: SidebarNavigationProps) {
  const pathname = usePathname();

  return (
    <NavigationContainer>
      {navItems.map((item) => {
        const Icon = item.icon;

        const isActive =
          pathname === item.href ||
          (item.href !== '/' && pathname.startsWith(`${item.href}/`));

        return (
          <NavItem
            key={item.href}
            icon={<Icon />}
            label={item.label}
            href={item.href}
            active={isActive}
          />
        );
      })}

      {admin && (
        <>
          <NavigationDivider />

          <NavItem
            icon={<LuUsers />}
            label="Partagés avec moi"
            href="/shared"
            active={pathname === '/shared'}
          />

          <NavItem
            icon={<HiOutlineStar />}
            label="Favoris"
            href="/favorites"
            active={pathname === '/favorites'}
          />

          <NavItem
            icon={<HiOutlineTrash />}
            label="Corbeille"
            href="/trash"
            active={pathname === '/trash'}
          />
        </>
      )}
    </NavigationContainer>
  );
}
