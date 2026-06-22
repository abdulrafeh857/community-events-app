import { useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { layout } from '@/theme';

import { getHorizontalPadding } from '../shared/getHorizontalPadding';
import type { AccessibilityProps } from '../shared/types';

export type ContainerProps = AccessibilityProps & {
  children: React.ReactNode;
  withHorizontalPadding?: boolean;
  constrainWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Container({
  children,
  withHorizontalPadding = true,
  constrainWidth = true,
  style,
  testID,
}: ContainerProps) {
  const { width } = useWindowDimensions();
  const horizontalPadding = withHorizontalPadding ? getHorizontalPadding(width) : 0;

  return (
    <View
      style={[
        {
          alignSelf: 'center',
          paddingHorizontal: horizontalPadding,
          width: '100%',
        },
        constrainWidth && { maxWidth: layout.contentMaxWidth },
        style,
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
}
