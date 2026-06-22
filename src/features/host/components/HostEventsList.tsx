import { useCallback, useMemo } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions, type ListRenderItem } from 'react-native';

import { AppHeader, AppText, EmptyState, Spacer } from '@/components';
import { EventCard } from '@/features/discover/components/EventCard';
import { HostHeader } from '@/features/host/components/HostHeader';
import { HostStats } from '@/features/host/components/HostStats';
import type { HostStats as HostStatsType } from '@/features/host/utils/selectHostProfile';
import type { Event } from '@/models/event';
import type { Host } from '@/models/host';
import { goBack } from '@/navigation';
import { getColumnCount, layout, spacing } from '@/theme';

export type HostEventsListProps = {
  host: Host;
  stats: HostStatsType;
  events: Event[];
};

export function HostEventsList({ host, stats, events }: HostEventsListProps) {
  const { width } = useWindowDimensions();
  const columnCount = getColumnCount(width);

  const keyExtractor = useCallback((item: Event) => item.id, []);

  const renderItem = useCallback<ListRenderItem<Event>>(({ item }) => {
    return (
      <View style={styles.gridItem}>
        <EventCard event={item} />
      </View>
    );
  }, []);

  const listHeader = useMemo(
    () => (
      <>
        <AppHeader
          onBackPress={goBack}
          subtitle={host.organization.length > 0 ? host.organization : 'Event host'}
          testID="host-profile-screen-header"
          title="Host Profile"
        />

        <HostHeader host={host} />

        <Spacer size="large" />

        <HostStats stats={stats} />

        <Spacer size="large" />

        <AppText testID="host-events-section-title" variant="subtitle">
          Hosted Events
        </AppText>

        <Spacer size="medium" />
      </>
    ),
    [host, stats],
  );

  const listEmptyComponent = useMemo(
    () => (
      <EmptyState
        description="This host has not published any events in the current catalog."
        testID="host-events-empty"
        title="No events from this host"
      />
    ),
    [],
  );

  return (
    <FlatList
      accessibilityLabel="Host events list"
      columnWrapperStyle={columnCount > 1 ? styles.columnWrapper : undefined}
      contentContainerStyle={styles.listContent}
      data={events}
      key={`host-events-grid-${columnCount}`}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmptyComponent}
      ListHeaderComponent={listHeader}
      numColumns={columnCount}
      renderItem={renderItem}
      testID="host-events-list"
    />
  );
}

const styles = StyleSheet.create({
  columnWrapper: {
    gap: layout.gridGap,
  },
  gridItem: {
    flex: 1,
    marginBottom: layout.gridGap,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.xxxl,
  },
});
