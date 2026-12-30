// DATAS
import { CardItemData } from '../../data/HomeScreen.data';
// STYLES
import {
  BottomNavigationContainer,
  NavItemIcon,
  NavItemLabel,
  NavItemWrapper,
} from './BottomNavigation.Styles';

interface BottomNavigationProps {
  navItems: CardItemData[];
}

export default function BottomNavigation({ navItems }: BottomNavigationProps) {
  return (
    <BottomNavigationContainer
      component="nav"
      aria-label="Navigation principale"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = item.active ?? false;

        return (
          <NavItemWrapper key={item.label} active={active}>
            <NavItemIcon>
              <Icon color="#72C889" />
            </NavItemIcon>

            <NavItemLabel active={active}>{item.label}</NavItemLabel>
          </NavItemWrapper>
        );
      })}
    </BottomNavigationContainer>
  );
}
