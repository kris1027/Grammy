// Lets TypeScript import a bundled PNG as an image source.
declare module '*.png' {
  import type { ImageRequireSource } from 'react-native';

  const source: ImageRequireSource;
  export = source;
}
