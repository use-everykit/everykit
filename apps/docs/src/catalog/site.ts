/** Where the pages will be. Search engines need whole addresses. */
const SITE_URL: string = (process.env.EXPO_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '');

const REPOSITORY = 'https://github.com/use-everykit/everykit';

export { REPOSITORY, SITE_URL };
