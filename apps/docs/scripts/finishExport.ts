import { appendFileSync, copyFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const DIST: string = path.resolve(import.meta.dirname, '../dist');
const SITE_URL: string | undefined = process.env.EXPO_PUBLIC_SITE_URL?.replace(/\/+$/, '');
const NOT_FOUND = '404.html';

const addressOf = (file: string): string =>
  `${SITE_URL}/${file.replace(/\.html$/, '').replace(/^index$/, '')}`;

const files: readonly string[] = readdirSync(DIST, { encoding: 'utf8', recursive: true }).filter(
  (file) => file.endsWith('.html'),
);

// Expo also writes an empty page for every pattern, such as `actions/[name].html`.
files
  .filter((file) => file.includes('['))
  .forEach((file) => {
    rmSync(path.join(DIST, file));
  });

// EAS Hosting answers unknown addresses with this file, most others with 404.html.
copyFileSync(path.join(DIST, NOT_FOUND), path.join(DIST, '+not-found.html'));

if (SITE_URL === undefined) {
  console.warn('No sitemap written. Set EXPO_PUBLIC_SITE_URL to the address of the site.');
} else {
  const urls = files
    .filter((file) => !/[+[]/.test(file) && file !== NOT_FOUND)
    .sort()
    .map((file) => `  <url><loc>${addressOf(file)}</loc></url>`);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ];
  writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap.join('\n'));
  appendFileSync(path.join(DIST, 'robots.txt'), `\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}
