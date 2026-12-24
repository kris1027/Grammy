import { sourcesIn } from '../test-fixtures/source-imports';
import { appRoutes } from '../test-fixtures/app-routes';

test('the route map that tests use matches the files in src/app', () => {
  const files = sourcesIn('src/app').map(({ path }) =>
    path.replace('src/app/', '').replace(/\.tsx?$/, ''),
  );
  // In this order too: Metro lists the files by name, and the router's first match depends on it.
  expect(Object.keys(appRoutes)).toEqual([...files].sort());
});
