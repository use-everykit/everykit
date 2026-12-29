import { BrowserWindow, nativeTheme } from 'electron';
import path from 'node:path';

import { listenToSwipes } from './appMenu';
import { addEditMenu } from './editMenu';
import { keepLinksOutside } from './links';
import { FIRST_PAGE } from './pages';
import { readPlace, rememberPlace } from './windowPlace';

/** The `canvas` of the first theme, so that the window does not flash before the page is there. */
const CANVAS = { light: '#ffffff', dark: '#1a0a17' } as const;

const openGallery = (): BrowserWindow => {
  const { bounds, isMaximized } = readPlace();
  const window = new BrowserWindow({
    ...bounds,
    minWidth: 360,
    minHeight: 480,
    show: false,
    title: 'Everykit',
    icon: path.join(__dirname, '../../icons/icon.png'),
    backgroundColor: nativeTheme.shouldUseDarkColors ? CANVAS.dark : CANVAS.light,
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });

  window.once('ready-to-show', () => {
    if (isMaximized) window.maximize();
    window.show();
  });
  window.on('page-title-updated', (event) => event.preventDefault());

  listenToSwipes(window);
  rememberPlace(window);
  addEditMenu(window.webContents);
  keepLinksOutside(window.webContents);
  void window.loadURL(FIRST_PAGE);
  return window;
};

export { openGallery };
