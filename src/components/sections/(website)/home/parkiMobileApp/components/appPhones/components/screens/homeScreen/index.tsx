import { Box } from '@mui/material';

import { BottomNavigation, Header, Overview, QuickAccess } from './components';

import { navItems, quickItems } from './data/HomeScreen.data';

import { HomeScreenRoot } from './HomeScreen.Styles';

export default function HomeScreen() {
  return (
    <HomeScreenRoot component="main" spacing={1.7}>
      <Header />

      <Overview />

      <QuickAccess quickItems={quickItems} />

      <Box sx={{ flex: 1 }} />

      <BottomNavigation navItems={navItems} />
    </HomeScreenRoot>
  );
}
