import {
  BrowserWindow,
  Menu,
  type MenuItemConstructorOptions,
  type NavigationHistory,
} from 'electron';

type Step = (history: NavigationHistory) => void;

const isMac: boolean = process.platform === 'darwin';

const goBack: Step = (history) => {
  if (history.canGoBack()) history.goBack();
};

const goForward: Step = (history) => {
  if (history.canGoForward()) history.goForward();
};

const inFocusedWindow = (step: Step): void => {
  const window = BrowserWindow.getFocusedWindow();
  if (window !== null) step(window.webContents.navigationHistory);
};

/** Each system has shortcuts of its own for this. On a Mac, Alt and an arrow moves the caret. */
const goMenu: MenuItemConstructorOptions = {
  label: 'Go',
  submenu: [
    {
      label: 'Back',
      accelerator: isMac ? 'Cmd+[' : 'Alt+Left',
      click: () => inFocusedWindow(goBack),
    },
    {
      label: 'Forward',
      accelerator: isMac ? 'Cmd+]' : 'Alt+Right',
      click: () => inFocusedWindow(goForward),
    },
  ],
};

/** On Windows and Linux it is hidden until someone presses Alt. Its shortcuts always work. */
const setAppMenu = (): void =>
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      ...(isMac ? [{ role: 'appMenu' } as const] : []),
      { role: 'fileMenu' },
      { role: 'editMenu' },
      goMenu,
      { role: 'viewMenu' },
      { role: 'windowMenu' },
    ]),
  );

/** The buttons at the side of a mouse on Windows, and a swipe with three fingers on a Mac. */
const listenToSwipes = (window: BrowserWindow): void => {
  const history = window.webContents.navigationHistory;
  window.on('app-command', (_event, command) => {
    if (command === 'browser-backward') goBack(history);
    if (command === 'browser-forward') goForward(history);
  });
  window.on('swipe', (_event, direction) => {
    if (direction === 'left') goBack(history);
    if (direction === 'right') goForward(history);
  });
};

export { listenToSwipes, setAppMenu };
