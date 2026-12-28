import { createConfig, restrictImports } from './base.mjs';

const NO_ALIAS = { regex: '^@/', message: 'Aliases would not resolve in a published package.' };
const DEEP_IMPORT = {
  regex: '^(\\.\\./)+[^./]+/',
  message: 'Import from the folder, as in ../theme.',
};
const INDEX = { regex: '(^|/)\\.\\.?/?$|/index$', message: 'Import from the file itself.' };

const library = (root) =>
  createConfig(root, {
    files: ['src/**/*.{ts,tsx}'],
    rules: restrictImports(NO_ALIAS, DEEP_IMPORT, INDEX),
  });

export { library };
