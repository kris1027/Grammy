import { setUpTests } from 'react-native-reanimated';

// Animations do not run in Jest: every part shows its own, finished look (spec 0012).
setUpTests();

// Runs after Jest's globals exist. Each test starts with empty saved progress (spec 0006).
type KvStoreMock = { readonly default: { readonly clearSync: () => boolean } };

beforeEach(() => {
  jest.requireMock<KvStoreMock>('expo-sqlite/kv-store').default.clearSync();
});
