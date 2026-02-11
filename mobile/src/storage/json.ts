import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Helpers genéricos para JSON no AsyncStorage.
 * Mantemos o armazenamento simples e explícito.
 */
export async function getJson<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function setJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

