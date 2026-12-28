import { app } from '@everykit/eslint-config/app';

const config = app(import.meta.dirname, ['reference']);

export { config as default };
