import { useCallback, useEffect, useMemo } from 'react';
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
  type ListRenderItem,
} from 'react-native';

import {
  AppHeader,
  AppIcon,
  Chip,
  EmptyState,
  ErrorState,
  IconButton,
  LoadingState,
  Screen,
  Spacer,
} from '@/components';
import { EventCard } from '@/features/discover/components/EventCard';
import { useNearbyLocation } from '@/features/discover/hooks/useNearbyLocation';
import type { Event } from '@/models/event';
import { CATEGORY_METADATA, type Category } from '@/models/category';
import type { Coordinates } from '@/models/coordinates';
import { navigateToCreateEvent } from '@/navigation';
import { getColumnCount, layout, spacing } from '@/theme';
import { isAsyncError, isAsyncLoading, isAsyncSuccess } from '@/types';
import { useAppState } from '@/state/hooks/useAppState';
import { useEvents } from '@/state/hooks/useEvents';

function DiscoverFilterRow({
  selectedCategory,
  nearbyFilterEnabled,
  onSelectCategory,
  onToggleNearby,
}: {
  selectedCategory: Category | null;
  nearbyFilterEnabled: boolean;
  onSelectCategory: (category: Category | null) => void;
  onToggleNearby: () => void;
}) {
  const handleSelectAll = useCallback(() => {
    onSelectCategory(null);
  }, [onSelectCategory]);

  const handleSelectCategory = useCallback(
    (category: Category) => {
      onSelectCategory(category);
    },
    [onSelectCategory],
  );

  return (
    <ScrollView
      accessibilityLabel="Event filters"
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryScroll}
    >
      <View style={styles.categoryRow}>
        <Chip
          accessibilityLabel="Nearby events"
          label="Nearby"
          onPress={onToggleNearby}
          selected={nearbyFilterEnabled}
          testID="discover-nearby-chip"
        />
        <Chip
          accessibilityLabel="All categories"
          label="All"
          onPress={handleSelectAll}
          selected={selectedCategory === null}
          testID="category-chip-all"
        />
        {Object.values(CATEGORY_METADATA).map((category) => (
          <Chip
            accessibilityLabel={`${category.label} category`}
            key={category.id}
            label={category.label}
            onPress={() => handleSelectCategory(category.id)}
            selected={selectedCategory === category.id}
            testID={`category-chip-${category.id}`}
          />
        ))}
      </View>
    </ScrollView>
  );
}

export function DiscoverScreen() {
  const { width } = useWindowDimensions();
  const columnCount = getColumnCount(width);

  const {
    isHydrated,
    selectedCategory,
    nearbyFilterEnabled,
    userLocation,
    setSelectedCategory,
    setNearbyFilterEnabled,
    setUserLocation,
  } = useAppState();
  const { eventsState, fetchEvents, refreshEvents } = useEvents();

  const handleLocationResolved = useCallback(
    (location: Coordinates) => {
      setUserLocation(location);
      setNearbyFilterEnabled(true);
    },
    [setNearbyFilterEnabled, setUserLocation],
  );

  const handlePermissionDenied = useCallback(() => {
    setNearbyFilterEnabled(false);
  }, [setNearbyFilterEnabled]);

  const { requestLocation } = useNearbyLocation({
    onLocationResolved: handleLocationResolved,
    onPermissionDenied: handlePermissionDenied,
  });

  const handleToggleNearby = useCallback(() => {
    if (nearbyFilterEnabled) {
      setNearbyFilterEnabled(false);
      return;
    }

    if (userLocation !== null) {
      setNearbyFilterEnabled(true);
      return;
    }

    void requestLocation();
  }, [nearbyFilterEnabled, requestLocation, setNearbyFilterEnabled, userLocation]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    void fetchEvents();
  }, [fetchEvents, isHydrated, nearbyFilterEnabled, selectedCategory, userLocation]);

  const handleRetry = useCallback(() => {
    void fetchEvents();
  }, [fetchEvents]);

  const handleRefresh = useCallback(() => {
    void refreshEvents();
  }, [refreshEvents]);

  const events = isAsyncSuccess(eventsState) ? eventsState.data : [];
  const isRefreshing = eventsState.status === 'refreshing';
  const showFullscreenLoading =
    !isHydrated ||
    eventsState.status === 'idle' ||
    (isAsyncLoading(eventsState) && events.length === 0);
  const showError = isAsyncError(eventsState);
  const showEmpty = isAsyncSuccess(eventsState) && events.length === 0;
  const showList = isAsyncSuccess(eventsState) && events.length > 0;

  const emptyDescription =
    nearbyFilterEnabled && userLocation !== null
      ? 'No events within 25 km. Try turning off Nearby or choosing another category.'
      : selectedCategory !== null
        ? 'Try selecting a different category or clear the filter.'
        : 'Check back later for new events in your area.';

  const handleCreateEvent = useCallback(() => {
    navigateToCreateEvent();
  }, []);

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
          rightAction={
            <View style={styles.headerActions}>
              <IconButton
                accessibilityLabel="Create event"
                icon={<AppIcon color="primary" name="add" size="small" />}
                onPress={handleCreateEvent}
                size="small"
                testID="discover-create-event"
              />
              <IconButton
                accessibilityLabel="Refresh events"
                disabled={showFullscreenLoading}
                icon={<AppIcon color="primary" name="refresh" size="small" />}
                onPress={handleRefresh}
                size="small"
                testID="discover-refresh"
              />
            </View>
          }
          subtitle="Find events near you"
          testID="discover-header"
          title="Discover"
        />

        <DiscoverFilterRow
          nearbyFilterEnabled={nearbyFilterEnabled}
          onSelectCategory={setSelectedCategory}
          onToggleNearby={handleToggleNearby}
          selectedCategory={selectedCategory}
        />

        <Spacer size="large" />
      </>
    ),
    [
      handleCreateEvent,
      handleRefresh,
      handleToggleNearby,
      nearbyFilterEnabled,
      selectedCategory,
      setSelectedCategory,
      showFullscreenLoading,
    ],
  );

  const listEmptyComponent = useMemo(() => {
    if (showFullscreenLoading) {
      return (
        <LoadingState message="Loading events..." testID="discover-loading" variant="fullscreen" />
      );
    }

    if (showError && isAsyncError(eventsState)) {
      return (
        <ErrorState
          message={eventsState.error.message}
          onRetry={handleRetry}
          testID="discover-error"
          title="Unable to load events"
        />
      );
    }

    if (showEmpty) {
      return (
        <EmptyState
          description={emptyDescription}
          testID="discover-empty"
          title="No events found"
        />
      );
    }

    return null;
  }, [emptyDescription, eventsState, handleRetry, showEmpty, showError, showFullscreenLoading]);

  return (
    <Screen accessibilityLabel="Discover events screen" testID="discover-screen">
      <FlatList
        columnWrapperStyle={columnCount > 1 ? styles.columnWrapper : undefined}
        contentContainerStyle={[
          styles.listContent,
          (showFullscreenLoading || showError || showEmpty) && styles.listContentCentered,
        ]}
        data={showList ? events : []}
        key={`discover-grid-${columnCount}`}
        keyExtractor={keyExtractor}
        ListEmptyComponent={listEmptyComponent}
        ListHeaderComponent={listHeader}
        numColumns={columnCount}
        refreshControl={
          showList ? (
            <RefreshControl onRefresh={handleRefresh} refreshing={isRefreshing} />
          ) : undefined
        }
        renderItem={renderItem}
        testID="discover-event-list"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  categoryScroll: {
    flexGrow: 0,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: spacing.small,
    paddingRight: spacing.large,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.extraSmall,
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
