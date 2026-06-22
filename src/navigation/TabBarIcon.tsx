import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View, type ColorValue } from 'react-native';

import { colors, radius, spacing } from '@/theme';

export type TabIconRoute = 'discover' | 'my-events';

type TabIconConfig = {
  active: keyof typeof Ionicons.glyphMap;
  inactive: keyof typeof Ionicons.glyphMap;
};

const TAB_ICON_MAP: Record<TabIconRoute, TabIconConfig> = {
  discover: {
    active: 'compass',
    inactive: 'compass-outline',
  },
  'my-events': {
    active: 'calendar',
    inactive: 'calendar-outline',
  },
};

const TAB_ICON_SIZE = 18;

export type TabBarIconProps = {
  route: TabIconRoute;
  color: ColorValue;
  focused: boolean;
};

/** Renders a tab bar icon with an active-state pill highlight. */
export function TabBarIcon({ route, color, focused }: TabBarIconProps) {
  const iconName = focused ? TAB_ICON_MAP[route].active : TAB_ICON_MAP[route].inactive;

  return (
    <View style={[styles.wrapper, focused && styles.wrapperFocused]}>
      <Ionicons color={color} name={iconName} size={TAB_ICON_SIZE} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    borderRadius: radius.round,
    justifyContent: 'center',
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.extraSmall,
  },
  wrapperFocused: {
    backgroundColor: `${colors.primary}1A`,
  },
});
