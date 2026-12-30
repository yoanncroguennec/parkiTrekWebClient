import { Stack } from '@mui/material';
// COMPONENTS
import { Content, ImageIllustration } from './components';
import { SplitLayout } from '@/src/components/common/layouts';

export default function ParkinsonSection() {
  return (
    <Stack sx={{ background: '#101311', padding: '80px 0' }}>
      <SplitLayout
        left={<ImageIllustration />}
        right={<Content />}
        maxWidth="xl"
        mobilePosition="below"
        mobileOverlay
        mobileOverlayColor="rgba(0,0,0,.6)"
        mobileOverlayPaddingVertical={40}
        mobileOverlayPaddingHorizontal={24}
        mobileOverlayBorderRadius={20}
      />
    </Stack>
  );
}
