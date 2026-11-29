// expo-symbols draws SF Symbols natively. In Jest it becomes a plain View that keeps
// the symbol name and colour, so tests can check which icon shows (spec 0003).
jest.mock('expo-symbols', () => {
  const { createElement } = jest.requireActual<typeof import('react')>('react');
  const { View } = jest.requireActual<typeof import('react-native')>('react-native');
  return {
    SymbolView: (props: Record<string, unknown>) =>
      createElement(View, { testID: 'icon', ...props }),
  };
});

// expo-sqlite is native, so the key value store becomes an in memory Map (spec 0006).
// Tests that render through the root layout read and seed it; it is cleared before each test.
jest.mock('expo-sqlite/kv-store', () => {
  const store = new Map<string, string>();
  return {
    __esModule: true,
    default: {
      getItemSync: (key: string) => store.get(key) ?? null,
      setItemSync: (key: string, value: string) => {
        store.set(key, value);
      },
      clearSync: () => {
        store.clear();
        return true;
      },
    },
  };
});
