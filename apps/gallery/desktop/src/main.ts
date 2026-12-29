import { app, session, type BrowserWindow } from 'electron';

import { setAppMenu } from './appMenu';
import { openGallery } from './galleryWindow';
import { claimScheme, servePages } from './pages';

const ALLOWED: ReadonlySet<string> = new Set(['clipboard-sanitized-write', 'fullscreen']);

let gallery: BrowserWindow | undefined;

const showGallery = (): void => {
  if (gallery === undefined || gallery.isDestroyed()) return;
  if (gallery.isMinimized()) gallery.restore();
  gallery.focus();
};

const start = async (): Promise<void> => {
  claimScheme();
  await app.whenReady();
  servePages();
  session.defaultSession.setPermissionRequestHandler((_page, permission, decide) =>
    decide(ALLOWED.has(permission)),
  );
  setAppMenu();
  gallery = openGallery();

  // A click on the icon in the Dock.
  app.on('activate', () => {
    if (gallery?.isDestroyed() !== false) gallery = openGallery();
  });
};

app.setAppUserModelId('app.everykit.gallery.desktop');

// A second start brings the open window to the front.
if (app.requestSingleInstanceLock()) {
  app.on('second-instance', showGallery);
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
  void start();
} else {
  app.quit();
}
