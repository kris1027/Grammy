import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const ROOT = join(__dirname, '..');

export type SourceFile = {
  /** From the repo root, for example `src/features/home/index.ts`. */
  readonly path: string;
  readonly text: string;
};

export type SourceImport = {
  readonly file: string;
  /**
   * What the import points at. `@/` and relative paths are resolved from the repo root, so
   * `../../lessons/model/types` cannot pass for a file of its own folder. A package keeps its name.
   */
  readonly target: string;
  /** True for `import type … from`, which is gone when the app runs. */
  readonly isTypeOnly: boolean;
};

const pathsIn = (dir: string): readonly string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return pathsIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });

/** Every TypeScript file under a folder, given from the repo root. */
export const sourcesIn = (folder: string): readonly SourceFile[] =>
  pathsIn(join(ROOT, folder)).map((path) => ({
    path: relative(ROOT, path),
    text: readFileSync(path, 'utf8'),
  }));

export const resolveImport = (file: string, name: string): string => {
  if (name.startsWith('@/')) return join('src', name.slice(2));
  return name.startsWith('.') ? join(dirname(file), name) : name;
};

export const importsIn = (folder: string): readonly SourceImport[] =>
  sourcesIn(folder).flatMap(({ path, text }) =>
    [
      ...text.matchAll(
        /(\b(?:import|export)\s+type\s[^'";]*?)?(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g,
      ),
    ].flatMap(([, typePrefix, name]) =>
      name === undefined
        ? []
        : [
            {
              file: path,
              target: resolveImport(path, name),
              isTypeOnly: typePrefix !== undefined,
            },
          ],
    ),
  );

/** True for a file inside the folder. The folder itself is its door, so it does not count. */
export const isInside = (folder: string, path: string): boolean => path.startsWith(`${folder}/`);
