'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { NavigationItem, NavigationItemLabel } from './NavItem.Styles';

interface NavItemProps {
  icon: ReactNode;
  label: string;
  href: string;
  active?: boolean;
}

export default function NavItem({
  icon,
  label,
  href,
  active = false,
}: NavItemProps) {
  return (
    <NavigationItem
      component={Link}
      href={href}
      active={active}
      aria-current={active ? 'page' : undefined}
    >
      {icon}
      <NavigationItemLabel>{label}</NavigationItemLabel>
    </NavigationItem>
  );
}
