import React from 'react';
import {
  LogoContainer,
  LogoIcon,
  LogoSubtitle,
  LogoTitle,
} from './SidebarLogo.Styles';
import { LuMountain } from 'react-icons/lu';

export default function SidebarLogo() {
  return (
    <LogoContainer>
      <LogoIcon>
        <LuMountain />
      </LogoIcon>

      <div>
        <LogoTitle>
          PARKI <span style={{ color: '#a6d94a' }}>TREK</span>
        </LogoTitle>

        <LogoSubtitle>
          Explorer autrement,
          <br />
          stationner librement.
        </LogoSubtitle>
      </div>
    </LogoContainer>
  );
}
