import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/constants/storage';
import { loadRsvpedEventIds, saveRsvpedEventIds } from '@/state/utils/persistence';

describe('RSVP persistence', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('returns an empty list when RSVP storage is missing', async () => {
    await expect(loadRsvpedEventIds()).resolves.toEqual([]);
  });

  it('loads persisted RSVP ids from AsyncStorage', async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.RSVP, JSON.stringify(['evt-1', 'evt-2']));

    await expect(loadRsvpedEventIds()).resolves.toEqual(['evt-1', 'evt-2']);
  });

  it('persists RSVP ids to AsyncStorage', async () => {
    await saveRsvpedEventIds(['evt-1']);

    await expect(AsyncStorage.getItem(STORAGE_KEYS.RSVP)).resolves.toBe(JSON.stringify(['evt-1']));
  });

  it('ignores invalid persisted RSVP payloads', async () => {
    await AsyncStorage.setItem(STORAGE_KEYS.RSVP, '{"invalid":true}');

    await expect(loadRsvpedEventIds()).resolves.toEqual([]);
  });
});
