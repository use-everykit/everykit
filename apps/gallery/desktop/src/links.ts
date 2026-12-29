import { shell, type WebContents } from 'electron';

import { isPage } from './pages';

const OUTSIDE: ReadonlySet<string> = new Set(['https:', 'http:', 'mailto:', 'tel:']);

/** Never hands a `file:` or an unknown scheme to the system, which could start a program. */
const openOutside = (address: string): void => {
  if (URL.canParse(address) && OUTSIDE.has(new URL(address).protocol)) {
    void shell.openExternal(address);
  }
};

/** Links to other sites open in the browser. The window only ever shows the pages of the app. */
const keepLinksOutside = (page: WebContents): void => {
  page.setWindowOpenHandler(({ url }) => {
    openOutside(url);
    return { action: 'deny' };
  });
  page.on('will-navigate', (event) => {
    if (isPage(event.url)) return;
    event.preventDefault();
    openOutside(event.url);
  });
};

export { keepLinksOutside };
