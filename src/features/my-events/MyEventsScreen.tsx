import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions, type ListRenderItem } from 'react-native';

import { AppHeader, Chip, EmptyState, LoadingState, Screen, Spacer } from '@/components';
import { EventCard } from '@/features/discover/components/EventCard';
import { useMyEvents } from '@/features/my-events/hooks/useMyEvents';
import type { MyEventsTab } from '@/features/my-events/utils/selectMyEvents';
import type { Event } from '@/models/event';
import { getColumnCount, layout, spacing } from '@/theme';

function MyEventsTabFilter({
  activeTab,
  onSelectTab,
}: {
  activeTab: MyEventsTab;
  onSelectTab: (tab: MyEventsTab) => void;
}) {
  const handleSelectUpcoming = useCallback(() => {
    onSelectTab('upcoming');
  }, [onSelectTab]);

  const handleSelectPast = useCallback(() => {
    onSelectTab('past');
  }, [onSelectTab]);

  return (
    <View accessibilityLabel="My events filters" style={styles.filterRow}>
      <Chip
        accessibilityLabel="Upcoming events"
        label="Upcoming"
        onPress={handleSelectUpcoming}
        selected={activeTab === 'upcoming'}
        testID="my-events-filter-upcoming"
      />
      <Chip
        accessibilityLabel="Past events"
        label="Past"
        onPress={handleSelectPast}
        selected={activeTab === 'past'}
        testID="my-events-filter-past"
      />
    </View>
  );
}

export function MyEventsScreen() {
  const { width } = useWindowDimensions();
  const columnCount = getColumnCount(width);
  const [activeTab, setActiveTab] = useState<MyEventsTab>('upcoming');
  const { events, isLoading } = useMyEvents(activeTab);

  const emptyTitle = activeTab === 'upcoming' ? 'No events yet' : 'No past events';
  const emptyDescription =
    activeTab === 'upcoming'
      ? 'RSVP to events on Discover and they will appear here.'
      : 'Events you attended will show up here after they end.';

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
        <AppHeader testID="my-events-header" title="My Events" />

        <MyEventsTabFilter activeTab={activeTab} onSelectTab={setActiveTab} />

        <Spacer size="large" />
      </>
    ),
    [activeTab],
  );

  const listEmptyComponent = useMemo(() => {
    if (isLoading) {
      return (
        <LoadingState
          message="Loading your events..."
          testID="my-events-loading"
          variant="inline"
        />
      );
    }

    return (
      <EmptyState
        accessibilityLabel={emptyTitle}
        description={emptyDescription}
        testID="my-events-empty"
        title={emptyTitle}
      />
    );
  }, [emptyDescription, emptyTitle, isLoading]);

  return (
    <Screen accessibilityLabel="My events screen" testID="my-events-screen">
      <FlatList
        accessibilityLabel="My events list"
        columnWrapperStyle={columnCount > 1 ? styles.columnWrapper : undefined}
        contentContainerStyle={[
          styles.listContent,
          (isLoading || events.length === 0) && styles.listContentCentered,
        ]}
        data={isLoading ? [] : events}
        key={`my-events-grid-${columnCount}`}
        keyExtractor={keyExtractor}
        ListEmptyComponent={listEmptyComponent}
        ListHeaderComponent={listHeader}
        numColumns={columnCount}
        renderItem={renderItem}
        testID="my-events-list"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    gap: spacing.small,
  },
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
  listContentCentered: {
    flex: 1,
  },
});
