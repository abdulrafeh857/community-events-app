import Ionicons from '@expo/vector-icons/Ionicons';
import type { ColorValue } from 'react-native';

import { colors, type ThemeColors } from '@/theme';

import type { AppTextColor } from '../AppText';

export type AppIconName = keyof typeof Ionicons.glyphMap;
export type AppIconSize = 'small' | 'medium' | 'large';

const iconSizeMap: Record<AppIconSize, number> = {
  small: 16,
  medium: 18,
  large: 20,
};

export type AppIconProps = {
  name: AppIconName;
  size?: AppIconSize;
  color?: AppTextColor | ColorValue;
};

function resolveIconColor(color: AppTextColor | ColorValue): ColorValue {
  if (typeof color === 'string' && color in colors) {
    return colors[color as keyof ThemeColors];
  }

  return color;
}

/** Renders a consistently sized vector icon from Ionicons. */
export function AppIcon({ name, size = 'medium', color = 'textPrimary' }: AppIconProps) {
  return <Ionicons color={resolveIconColor(color)} name={name} size={iconSizeMap[size]} />;
}
