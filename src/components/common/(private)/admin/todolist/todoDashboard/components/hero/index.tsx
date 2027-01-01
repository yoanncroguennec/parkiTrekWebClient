import { LinearProgress, Stack, Typography } from '@mui/material';
import { FiCheckCircle, FiTarget } from 'react-icons/fi';

const bgProfil = '/assets/imgs/(private)/dashboard/profil/bgProfil.jpg';

type HeroProps = {
  progress: number;
  total: number;
  completed: number;
};

export default function Hero({ progress, total, completed }: HeroProps) {
  return (
    <Stack
      sx={{
        flexDirection: 'row',
      }}
    >
      <Stack
        sx={{
          backgroundImage: `
    linear-gradient(
      90deg,
      rgba(5, 25, 38, 0.88) 0%,
      rgba(5, 25, 38, 0.55) 50%,
      rgba(5, 25, 38, 0.10) 100%
    ),
    url("${bgProfil}")
  `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '30px',
          height: '250px',
          padding: '25px 50px',
          width: '50vw',
        }}
      >
        <Stack
          sx={{
            alignItems: 'center',
            color: '#FFF',
            flexDirection: 'row',
            gap: 1.5,
          }}
        >
          <FiTarget color="#FFF" size={24} />
          <Typography sx={{ fontSize: '22px' }}>Progression globale</Typography>
        </Stack>
        <Typography
          sx={{
            color: '#FFF',
            fontSize: '55px',
            fontWeight: 'bold',
            letterSpacing: '-3px',
            lineHeight: 1.2,
            marginTop: '4px',
          }}
        >
          {Math.round(progress)}%
        </Typography>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 8,
            borderRadius: 10,
            bgcolor: '#456254',
            '& .MuiLinearProgress-bar': {
              bgcolor: '#B9D99D',
              borderRadius: 10,
              transition: 'transform .5s ease',
            },
          }}
        />

        {[
          {
            label: 'Tâches terminées',
            value: `${completed}/${total}`,
            icon: FiCheckCircle,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <Stack
              key={stat.label}
              sx={{ color: '#FFF', flexDirection: 'row', gap: 1 }}
            >
              <Icon color="#FFF" size={18} />
              <Typography sx={{ fontSize: 24, fontWeight: 750, }}>
                {stat.value}
              </Typography>
              <Typography sx={{ fontSize: 10, }}>
                {stat.label}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
}
