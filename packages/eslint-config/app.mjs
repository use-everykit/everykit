import { readdirSync } from 'node:fs';
import path from 'node:path';

import { createConfig, restrictImports } from './base.mjs';

const NO_RELATIVE = { regex: '^\\.', message: 'Import from the folder, as in @/components.' };
const OUT_OF_FOLDER = { regex: '^\\.\\./', message: 'Import from the folder, as in @/components.' };
// A route has no index to come from.
const deepImport = (split) => ({
  regex: `^@/(?!app/|(?:${split.join('|') || '-'})/[^/]+$)[^/]+/`,
  message: 'Import from the folder, as in @/components.',
});

const ownAlias = (folder) => ({
  regex: `^@/${folder}$`,
  message: 'Inside its own folder, import the file by a relative path.',
});

/** `split` names the folders whose subfolders have an index each, to keep routes small. */
const app = (root, split = []) => {
  const deep = deepImport(split);
  const folders = readdirSync(path.join(root, 'src')).filter((name) => name !== 'app');
  return createConfig(
    root,
    ...folders.map((folder) => ({
      files: [`src/${folder}/*.{ts,tsx}`],
      rules: restrictImports(OUT_OF_FOLDER, deep, ownAlias(folder)),
    })),
    { files: ['src/app/**/*.{ts,tsx}'], rules: restrictImports(NO_RELATIVE, deep) },
  );
};

export { app };
