import React from 'react';
import {
  AdventureButton,
  AdventureCard,
  AdventureDescription,
  AdventureTitle,
  BottomContainer,
  StorageCard,
  StorageHeader,
  StorageInfo,
  StoragePercentage,
  StorageTitle,
  StorageValue,
} from './SidebarBottom.Styles';
import { HiOutlineCloud } from 'react-icons/hi';
import { LinearProgress } from '@mui/material';

export default function SidebarBottom() {
  return (
    <BottomContainer>
      <AdventureCard>
        <AdventureTitle>L&apos;aventure</AdventureTitle>

        <AdventureDescription>
          commence là où
          <br />
          la route s&apos;arrête.
        </AdventureDescription>

        <AdventureButton size="small">Découvrir</AdventureButton>
      </AdventureCard>

      <StorageCard>
        <StorageHeader>
          <HiOutlineCloud />

          <StorageTitle>ESPACE UTILISÉ</StorageTitle>
        </StorageHeader>

        <StorageInfo>
          <StorageValue>4,32 Go / 20 Go</StorageValue>

          <StoragePercentage>21%</StoragePercentage>
        </StorageInfo>

        <LinearProgress variant="determinate" value={21} />
      </StorageCard>
    </BottomContainer>
  );
}
