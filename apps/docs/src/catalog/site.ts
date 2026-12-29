/** Where the pages will be. Search engines need whole addresses. */
const SITE_URL: string = (process.env.EXPO_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');

/** The folder of the host that the site is in, such as `/everykit`. The development server has no such folder. */
const BASE_PATH: string = __DEV__ ? '' : (process.env.EXPO_BASE_URL ?? '');

/** Where a page or a file of the site is on its host. Other addresses stay as they are. */
const addressOf = (path: string): string => (path.startsWith('/') ? BASE_PATH + path : path);

const REPOSITORY = 'https://github.com/use-everykit/everykit';

export { addressOf, BASE_PATH, REPOSITORY, SITE_URL };
