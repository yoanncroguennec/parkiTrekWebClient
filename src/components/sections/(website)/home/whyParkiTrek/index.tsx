import { Stack } from '@mui/material';
import { ImageIllustration, Content } from './components';
import { SplitLayout } from '@/src/components/common/layouts';

export default function WhyParkiTrekSection() {
  return (
    <Stack sx={{ margin: '80px 0' }}>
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
