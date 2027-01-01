'use client';

import { Fragment } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

import {
  Eyebrow,
  ProductButton,
  ReasonSection,
  ReasonText,
  ReasonTitle,
} from './Reason.Styles';
import type { EquipmentTabValue } from '../../types/equipment.types';
import { EQUIPMENT_CONFIG } from '../../data/equipments';

interface ReasonProps {
  activeTab: EquipmentTabValue;
}

export default function Reason({ activeTab }: ReasonProps) {
  const currentConfig = EQUIPMENT_CONFIG[activeTab];

  return (
    <ReasonSection>
      <div>
        <Eyebrow>{currentConfig.reasonEyebrow}</Eyebrow>

        <ReasonTitle>
          {currentConfig.reasonTitle.map((line, index) => (
            <Fragment key={index}>
              {index > 0 && <br />}

              {index === currentConfig.reasonTitle.length - 1 ? (
                <span>{line}</span>
              ) : (
                line
              )}
            </Fragment>
          ))}
        </ReasonTitle>
      </div>

      <div>
        <ReasonText>{currentConfig.reasonDescription}</ReasonText>

        <ProductButton
          // component="a"
          href="https://www.dji.com/fr"
          // target="_blank"
          rel="noopener noreferrer"
          endIcon={<FiArrowUpRight />}
        >
          Explorer DJI
        </ProductButton>
      </div>
    </ReasonSection>
  );
}
