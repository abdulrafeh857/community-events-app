import { memo } from 'react';
import { StyleSheet } from 'react-native';

import { AppImage } from '@/components';
import { radius } from '@/theme';
import type { UrlString } from '@/types';

export type EventHeroImageProps = {
  coverImage: UrlString;
  title: string;
};

function EventHeroImageComponent({ coverImage, title }: EventHeroImageProps) {
  return (
    <AppImage
      accessibilityLabel={`${title} cover image`}
      aspectRatio={16 / 9}
      source={{ uri: coverImage }}
      style={styles.image}
      testID="event-detail-hero-image"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    borderBottomLeftRadius: radius.large,
    borderBottomRightRadius: radius.large,
    width: '100%',
  },
});

export const EventHeroImage = memo(EventHeroImageComponent);
