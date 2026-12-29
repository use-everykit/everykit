import { app, screen, type BrowserWindow, type Rectangle } from 'electron';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

interface WindowPlace {
  readonly bounds: Partial<Rectangle>;
  readonly isMaximized: boolean;
}

const USUAL: WindowPlace = { bounds: { width: 1200, height: 800 }, isMaximized: false };

const placeFile = (): string => path.join(app.getPath('userData'), 'window.json');

const isRectangle = (value: unknown): value is Rectangle =>
  typeof value === 'object' &&
  value !== null &&
  ['x', 'y', 'width', 'height'].every((side) => Number.isInteger(Reflect.get(value, side)));

/** The screen it was on may be gone. */
const isOnScreen = ({ x, y, width, height }: Rectangle): boolean =>
  screen.getAllDisplays().some(({ workArea }) => {
    const across = Math.min(x + width, workArea.x + workArea.width) - Math.max(x, workArea.x);
    const down = Math.min(y + height, workArea.y + workArea.height) - Math.max(y, workArea.y);
    return across >= 100 && down >= 100;
  });

const readPlace = (): WindowPlace => {
  try {
    const saved: unknown = JSON.parse(readFileSync(placeFile(), 'utf8'));
    if (typeof saved !== 'object' || saved === null || !('bounds' in saved)) return USUAL;
    if (!isRectangle(saved.bounds) || !isOnScreen(saved.bounds)) return USUAL;
    return {
      bounds: saved.bounds,
      isMaximized: 'isMaximized' in saved && saved.isMaximized === true,
    };
  } catch {
    // Missing on the first start, or cut off by a crash.
    return USUAL;
  }
};

/** Opens the window next time where it was closed. */
const rememberPlace = (window: BrowserWindow): void => {
  window.on('close', () => {
    const place: WindowPlace = {
      bounds: window.getNormalBounds(),
      isMaximized: window.isMaximized(),
    };
    try {
      writeFileSync(placeFile(), JSON.stringify(place));
    } catch {
      // A full disk must not keep the window open.
    }
  });
};

export { readPlace, rememberPlace };
