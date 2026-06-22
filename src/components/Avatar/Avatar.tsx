import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { AppImage } from '../AppImage';
import { AppText } from '../AppText';
import type { AccessibilityProps } from '../shared/types';

export type AvatarSize = 'small' | 'medium' | 'large';

export type AvatarProps = AccessibilityProps & {
  imageSource?: React.ComponentProps<typeof AppImage>['source'];
  initials?: string;
  size?: AvatarSize;
};

const sizeMap: Record<AvatarSize, number> = {
  small: spacing.xxxl,
  medium: spacing.massive,
  large: spacing.colossal,
};

const fontVariantMap: Record<AvatarSize, 'caption' | 'label' | 'subtitle'> = {
  small: 'caption',
  medium: 'label',
  large: 'subtitle',
};

function AvatarComponent({
  imageSource,
  initials,
  size = 'medium',
  accessibilityLabel,
  testID,
}: AvatarProps) {
  const dimension = sizeMap[size];
  const label = accessibilityLabel ?? (initials ? `Avatar for ${initials}` : 'Avatar');

  if (imageSource !== undefined) {
    return (
      <AppImage
        accessibilityLabel={label}
        borderRadius="round"
        source={imageSource}
        style={{ height: dimension, width: dimension }}
        testID={testID}
      />
    );
  }

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="image"
      style={[styles.fallback, { height: dimension, width: dimension }]}
      testID={testID}
    >
      <AppText color="primary" variant={fontVariantMap[size]}>
        {initials?.slice(0, 2).toUpperCase() ?? '?'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    backgroundColor: colors.divider,
    borderRadius: radius.round,
    justifyContent: 'center',
  },
});

export const Avatar = memo(AvatarComponent);
