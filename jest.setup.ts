import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// React Native 0.85 moved this module from Libraries/Animated/.
jest.mock('react-native/src/private/animated/NativeAnimatedHelper', () => ({}));

jest.mock('@/navigation', () => ({
  navigateToEvent: jest.fn(),
  navigateToHost: jest.fn(),
  navigateToDiscover: jest.fn(),
  navigateToMyEvents: jest.fn(),
  navigateToCreateEvent: jest.fn(),
  goBack: jest.fn(),
  replaceWithDiscover: jest.fn(),
  ROUTES: {
    root: '/',
    discover: '/(tabs)/discover',
    myEvents: '/(tabs)/my-events',
    createEvent: '/create-event',
    event: (id: string) => `/event/${id}`,
    eventWeb: (id: string) => `/events/${id}`,
    host: (id: string) => `/host/${id}`,
  },
}));

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn().mockResolvedValue({ granted: true }),
  launchImageLibraryAsync: jest.fn().mockResolvedValue({ canceled: true, assets: [] }),
  MediaTypeOptions: { Images: 'images' },
}));

jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  getCurrentPositionAsync: jest
    .fn()
    .mockResolvedValue({ coords: { latitude: 25.1972, longitude: 55.2744 } }),
  PermissionStatus: { GRANTED: 'granted', DENIED: 'denied' },
  Accuracy: { Balanced: 3 },
}));

jest.mock('@/services/instances', () => {
  const { createMockEventService } = require('@/test/mock-services');

  return {
    eventService: createMockEventService(),
    apiClient: {},
  };
});
