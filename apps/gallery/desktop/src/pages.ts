import { app, net, protocol } from 'electron';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SCHEME = 'everykit';
const HOST = 'gallery';
const FOLDER: string = path.join(__dirname, '../pages');
const NOT_FOUND: string = path.join(FOLDER, '+not-found.html');

/** Set by `npm run dev`, which takes the pages from Metro so that changes show at once. */
const DEV_SERVER: string = app.isPackaged ? '' : app.commandLine.getSwitchValue('pages');

const FIRST_PAGE: string = DEV_SERVER === '' ? `${SCHEME}://${HOST}/` : DEV_SERVER;

/** The exported pages start React with a script inside the HTML. */
const POLICY: string = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join('; ');

const isInside = (file: string): boolean => file.startsWith(FOLDER + path.sep);

/** `/buttons` is the file `buttons.html`, as on a web server. */
const fileOf = (address: string): string | undefined => {
  const file = path.join(FOLDER, decodeURIComponent(new URL(address).pathname));
  const candidates =
    path.extname(file) === '' ? [`${file}.html`, path.join(file, 'index.html')] : [file];
  return candidates.find((candidate) => isInside(candidate) && existsSync(candidate));
};

const answer = async (request: Request): Promise<Response> => {
  const file = fileOf(request.url);
  const { body, headers } = await net.fetch(pathToFileURL(file ?? NOT_FOUND).href);
  const answered = new Headers(headers);
  answered.set('Content-Security-Policy', POLICY);
  return new Response(body, { status: file === undefined ? 404 : 200, headers: answered });
};

/** Has to run before the app is ready. Gives the pages what a browser allows only over https. */
const claimScheme = (): void =>
  protocol.registerSchemesAsPrivileged([
    { scheme: SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true } },
  ]);

const servePages = (): void => protocol.handle(SCHEME, answer);

const isPage = (address: string): boolean =>
  URL.canParse(address) && new URL(address).host === new URL(FIRST_PAGE).host;

export { claimScheme, FIRST_PAGE, isPage, servePages };
