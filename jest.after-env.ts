// Runs after Jest's globals exist. Each test starts with empty saved progress (spec 0006).
type KvStoreMock = { readonly default: { readonly clearSync: () => boolean } };

beforeEach(() => {
  jest.requireMock<KvStoreMock>('expo-sqlite/kv-store').default.clearSync();
});
