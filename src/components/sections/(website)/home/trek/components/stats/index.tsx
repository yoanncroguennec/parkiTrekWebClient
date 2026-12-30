import {
  StatsGrid,
  TrekStatCard,
  TrekStatContent,
  TrekStatIcon,
  TrekStatLabel,
  TrekStats,
  TrekStatSuffix,
  TrekStatValue,
} from './Stats.Styles';
import { MdArrowOutward } from 'react-icons/md';
import { trekStats } from './data/trekStats';
import { PrimaryButton } from '@/src/components/ui';
import { isNumeric } from '@/src/helpers/isNumeric';

export default function Stats({}) {
  function handleMyTreks() {
    console.log('Histoire');
  }

  return (
    <TrekStats>
      <StatsGrid>
        {trekStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <TrekStatCard key={stat.label}>
              <TrekStatIcon>
                <Icon />
              </TrekStatIcon>

              <TrekStatContent>
                <TrekStatValue isNumeric={isNumeric(stat.value)}>
                  {stat.value}

                  {stat.suffix && (
                    <TrekStatSuffix>{stat.suffix}</TrekStatSuffix>
                  )}
                </TrekStatValue>

                <TrekStatLabel>{stat.label}</TrekStatLabel>
              </TrekStatContent>
            </TrekStatCard>
          );
        })}
      </StatsGrid>

      <PrimaryButton
        buttons={[
          {
            active: true,
            endIcon: MdArrowOutward,
            onClick: handleMyTreks,
            text: 'Découvrir mes treks',
            variant: 'contained',
            background: 'linear-gradient(90deg, #22c55e, #84cc16)',
            boxShadow: '0 15px 35px rgba(34,197,94,.35)',
            backgroundHover: 'linear-gradient(90deg, #22c55e, #84cc16)',
          },
        ]}
      />
    </TrekStats>
  );
}
