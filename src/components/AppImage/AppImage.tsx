import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Image, type ImageContentFit, type ImageSource } from 'expo-image';

import { colors, radius, type RadiusToken } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type AppImageProps = AccessibilityProps & {
  source: ImageSource;
  fallbackSource?: ImageSource;
  borderRadius?: RadiusToken;
  aspectRatio?: number;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
  style?: StyleProp<ViewStyle>;
  showLoadingIndicator?: boolean;
};

function mapResizeMode(resizeMode: AppImageProps['resizeMode']): ImageContentFit {
  switch (resizeMode) {
    case 'contain':
      return 'contain';
    case 'stretch':
      return 'fill';
    case 'center':
      return 'none';
    case 'cover':
    default:
      return 'cover';
  }
}

export function AppImage({
  source,
  fallbackSource,
  borderRadius: borderRadiusToken = 'medium',
  aspectRatio,
  resizeMode = 'cover',
  style,
  showLoadingIndicator = true,
  accessibilityLabel,
  testID,
}: AppImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const resolvedSource = hasError && fallbackSource !== undefined ? fallbackSource : source;
  const cornerRadius = radius[borderRadiusToken];
  const contentFit = useMemo(() => mapResizeMode(resizeMode), [resizeMode]);

  const handleLoadEnd = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsLoading(false);
  }, []);

  return (
    <View
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="image"
      style={[styles.container, { borderRadius: cornerRadius, aspectRatio }, style]}
      testID={testID}
    >
      <Image
        accessibilityLabel={accessibilityLabel}
        contentFit={contentFit}
        onError={handleError}
        onLoadEnd={handleLoadEnd}
        source={resolvedSource}
        style={[styles.image, { borderRadius: cornerRadius }]}
        transition={200}
      />

      {isLoading && showLoadingIndicator ? (
        <View style={[styles.overlay, { borderRadius: cornerRadius }]}>
          <ActivityIndicator color={colors.primary} />
        </View>
      ) : null}

      {hasError && fallbackSource === undefined ? (
        <View
          accessibilityLabel={accessibilityLabel ?? 'Image unavailable'}
          style={[styles.placeholder, { borderRadius: cornerRadius }]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.divider,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    backgroundColor: colors.divider,
    justifyContent: 'center',
  },
  placeholder: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.border,
  },
});
