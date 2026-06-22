import { Tabs } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';

import { TabBarIcon } from '@/navigation/TabBarIcon';
import { colors, shadows, spacing, typography } from '@/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        tabBarStyle: styles.tabBar,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarAccessibilityLabel: 'Discover tab',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} route="discover" />
          ),
        }}
      />
      <Tabs.Screen
        name="my-events"
        options={{
          title: 'My Events',
          tabBarAccessibilityLabel: 'My Events tab',
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon color={color} focused={focused} route="my-events" />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: Platform.select({ ios: 84, android: 64, default: 60 }),
    paddingBottom: Platform.select({
      ios: spacing.large,
      android: spacing.small,
      default: spacing.small,
    }),
    paddingTop: spacing.extraSmall,
    ...shadows.small,
  },
  tabItem: {
    paddingTop: spacing.extraSmall,
  },
  tabLabel: {
    ...typography.caption,
    fontWeight: '600',
    marginTop: spacing.extraSmall,
  },
});
