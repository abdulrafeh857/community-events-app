import AsyncStorage from '@react-native-async-storage/async-storage';

/** Thin AsyncStorage wrapper with no business logic. */
export const storage = {
  getItem: (key: string): Promise<string | null> => AsyncStorage.getItem(key),
  setItem: (key: string, value: string): Promise<void> => AsyncStorage.setItem(key, value),
  removeItem: (key: string): Promise<void> => AsyncStorage.removeItem(key),
};

export type StorageAdapter = typeof storage;
