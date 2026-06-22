import { Children, isValidElement, useMemo, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { getColumnCount, layout, spacing } from '@/theme';

type ResponsiveGridProps = {
  children: ReactNode;
  testID?: string;
};

/** Responsive grid layout: 1 column on phone, 2+ columns on tablet and web. */
export function ResponsiveGrid({ children, testID }: ResponsiveGridProps) {
  const { width } = useWindowDimensions();
  const columnCount = getColumnCount(width);

  const items = useMemo(
    () => Children.toArray(children).filter(isValidElement) as ReactElement[],
    [children],
  );

  const itemBasis = `${100 / columnCount}%` as const;

  return (
    <View accessibilityRole="none" style={styles.grid} testID={testID}>
      {items.map((child, index) => (
        <View
          key={child.key ?? `grid-item-${index}`}
          style={[styles.item, { flexBasis: itemBasis }]}
        >
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: layout.gridGap,
    width: '100%',
  },
  item: {
    flexGrow: 1,
    maxWidth: '100%',
    minWidth: spacing.colossal,
    paddingBottom: spacing.small,
  },
});
