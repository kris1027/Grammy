import Storage from 'expo-sqlite/kv-store';

// The only file in the app that imports expo-sqlite/kv-store (spec 0006, AC-9).

export const PROGRESS_KEY = 'grammy.progress';

/** Sync read and write of the saved text. Either may throw; the provider catches. */
export type ProgressStorage = {
  readonly read: () => string | null;
  readonly write: (value: string) => void;
};

export const kvProgressStorage: ProgressStorage = {
  read: () => Storage.getItemSync(PROGRESS_KEY),
  write: (value) => Storage.setItemSync(PROGRESS_KEY, value),
};
