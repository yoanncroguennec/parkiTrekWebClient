import type { ReactNode } from 'react';

// HELPERS

// ICONS
import { MdSignalCellularAlt, MdWifi } from 'react-icons/md';

// STYLES
import {
  PhoneFrameRoot,
  PhoneScreen,
  PhoneStatusBar,
  PhoneStatusNetwork,
  PhoneNetworkLabel,
  PhoneBattery,
  DynamicIsland,
} from './PhoneFrame.Styles';
import LocalTime from '@/src/helpers/dateLocalTime';

interface PhoneFrameProps {
  children: ReactNode;
}

export default function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <PhoneFrameRoot>
      <PhoneScreen>
        <PhoneStatusBar>
          <LocalTime />

          <DynamicIsland />

          <PhoneStatusNetwork>
            <MdWifi />

            <MdSignalCellularAlt />

            <PhoneNetworkLabel component="span">5G</PhoneNetworkLabel>

            <PhoneBattery />
          </PhoneStatusNetwork>
        </PhoneStatusBar>

        {children}
      </PhoneScreen>
    </PhoneFrameRoot>
  );
}
