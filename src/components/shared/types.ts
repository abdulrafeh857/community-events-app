import type { AccessibilityRole } from 'react-native';

/** Common accessibility props shared across UI primitives. */
export type AccessibilityProps = {
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  testID?: string;
};
