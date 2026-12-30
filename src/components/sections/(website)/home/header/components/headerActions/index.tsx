// UI
import { PrimaryButton } from '@/src/components/ui';
// ICONS
import { MdPlayCircleOutline } from 'react-icons/md';
// STYLES
import { Buttons } from './HeaderActions.Styles';

export default function HeaderActions() {
  return (
    <Buttons>
      <PrimaryButton
        buttons={[
          {
            text: 'Découvrir le projet',
            variant: 'contained',
            background: 'linear-gradient(90deg, #22c55e, #84cc16)',
            boxShadow: '0 15px 35px rgba(34,197,94,.35)',
            backgroundHover: 'linear-gradient(90deg, #22c55e, #84cc16)',
          },
          {
            icon: MdPlayCircleOutline,
            text: 'Voir la vidéo',
            variant: 'outlined',
            boxShadow: '0 15px 35px rgba(34,197,94,.35)',
            backgroundHover: 'linear-gradient(90deg, #bfe1cc, #899578)',
          },
        ]}
      />
    </Buttons>
  );
}
