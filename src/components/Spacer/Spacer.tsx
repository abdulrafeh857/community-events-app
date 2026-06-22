import { memo } from 'react';
import { View } from 'react-native';

import { spacing, type SpacingToken } from '@/theme';

import type { AccessibilityProps } from '../shared/types';

export type SpacerProps = AccessibilityProps & {
  size?: SpacingToken;
  horizontal?: boolean;
};

function SpacerComponent({ size = 'medium', horizontal = false, testID }: SpacerProps) {
  const dimension = spacing[size];

  return <View testID={testID} style={horizontal ? { width: dimension } : { height: dimension }} />;
}

export const Spacer = memo(SpacerComponent);
