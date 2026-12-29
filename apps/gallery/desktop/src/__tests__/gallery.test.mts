import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

import { _electron, type ElectronApplication, type Page } from 'playwright-core';

const FOLDER: string = path.join(import.meta.dirname, '../..');
const PAGES: string = path.join(FOLDER, 'build/pages');
const ADDRESS: string = 'everykit://gallery';
const electron: string = createRequire(import.meta.url)('electron');

const isRoute = (file: string): boolean => file.endsWith('.html') && !/^[+_]/.test(file);

const routes: readonly string[] = readdirSync(PAGES)
  .filter(isRoute)
  .map((file) => `/${file.replace(/(?:index)?\.html$/, '')}`);

const settings: string = mkdtempSync(path.join(tmpdir(), 'everykit-'));

const launch = async (): Promise<ElectronApplication> =>
  _electron.launch({
    executablePath: electron,
    args: [
      FOLDER,
      `--user-data-dir=${settings}`,
      // The sandbox of Chromium needs rights that a container or a build server may not give.
      ...(process.env['EVERYKIT_NO_SANDBOX'] === undefined ? [] : ['--no-sandbox']),
    ],
  });

describe('The desktop app', () => {
  let app: ElectronApplication;
  let page: Page;
  const problems: string[] = [];

  const open = async (route: string): Promise<void> => {
    await page.goto(`${ADDRESS}${route}`);
    await page.locator('main').last().waitFor();
  };

  const resize = async (width: number, height: number): Promise<void> => {
    await app.evaluate(
      ({ BrowserWindow }, size) => BrowserWindow.getAllWindows()[0]?.setContentSize(...size),
      [width, height] satisfies [number, number],
    );
    await page.waitForFunction((expected) => Math.abs(window.innerWidth - expected) < 2, width);
  };

  before(async () => {
    app = await launch();
    page = await app.firstWindow();
    page.on('pageerror', ({ message }) => problems.push(message));
    page.on('console', (entry) => {
      const isOffline = entry.text().includes('net::ERR_');
      if (['error', 'warning'].includes(entry.type()) && !isOffline) problems.push(entry.text());
    });
    await page.locator('main').last().waitFor();
  });

  after(async () => {
    await app.close();
    rmSync(settings, { recursive: true, force: true, maxRetries: 5 });
  });

  it('opens every page wide and narrow without an error', async () => {
    assert.ok(routes.length > 20);
    for (const width of [1200, 400]) {
      await resize(width, 800);
      for (const route of routes) {
        await open(route);
        const extra = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        assert.ok(extra <= 1, `${route} is ${extra} points too wide at ${width}`);
      }
    }
    await resize(1200, 800);
    assert.deepEqual(problems, []);
  });

  it('keeps the page away from Node.js', async () => {
    // The bundle brings a `process` of its own that holds only `env`.
    const found = await page.evaluate(() => [
      typeof Reflect.get(window, 'require'),
      typeof Reflect.get(window, 'module'),
      typeof Reflect.get(Reflect.get(window, 'process') ?? {}, 'versions'),
    ]);
    assert.deepEqual(found, ['undefined', 'undefined', 'undefined']);
  });

  it('answers with nothing from outside its folder', async () => {
    const statuses = await page.evaluate(async () => {
      const addresses = ['/nowhere', '/..%2f..%2fpackage.json', '/%2e%2e/app/main.js'];
      const answers = await Promise.all(addresses.map(async (address) => fetch(address)));
      return answers.map(({ status }) => status);
    });
    assert.deepEqual(statuses, [404, 404, 404]);
  });

  it('opens links to other sites in the browser', async () => {
    await app.evaluate(({ shell }) => {
      Reflect.set(globalThis, 'opened', []);
      shell.openExternal = async (address) => {
        Reflect.get(globalThis, 'opened').push(address);
      };
    });
    await open('/');
    await page.evaluate(() => {
      window.open('https://example.com/');
      window.open('file:///etc/passwd');
      window.location.href = 'https://example.com/moved';
    });
    await page.waitForTimeout(500);

    const opened = await app.evaluate(() => Reflect.get(globalThis, 'opened'));
    assert.deepEqual(opened, ['https://example.com/', 'https://example.com/moved']);
    assert.equal(page.url(), `${ADDRESS}/`);
    assert.equal(app.windows().length, 1);
  });

  it('goes back and forward from the menu', async () => {
    const choose = async (label: string): Promise<void> =>
      app.evaluate(({ BrowserWindow, Menu }, name) => {
        const window = BrowserWindow.getAllWindows()[0];
        window?.focus();
        BrowserWindow.getFocusedWindow = () => window ?? null;
        const go = Menu.getApplicationMenu()?.items.find((item) => item.label === 'Go');
        go?.submenu?.items.find((item) => item.label === name)?.click();
      }, label);

    await open('/');
    await page.getByRole('link', { name: 'Buttons' }).click();
    await page.waitForURL(`${ADDRESS}/buttons`);
    await choose('Back');
    await page.waitForURL(`${ADDRESS}/`);
    await choose('Forward');
    await page.waitForURL(`${ADDRESS}/buttons`);
  });

  it('draws scroll bars that match the page', async () => {
    const schemeOf = async (): Promise<string> =>
      page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);

    await open('/');
    await page.getByText('Dark', { exact: true }).click();
    assert.equal(await schemeOf(), 'dark');
    await page.getByText('Light', { exact: true }).click();
    assert.equal(await schemeOf(), 'light');
    await page.getByText('Device', { exact: true }).click();
  });

  it('opens a dialog and closes it with escape', async () => {
    await open('/overlays');
    const opener = page.locator('main [role=button]').first();
    await opener.click();
    await page.getByRole('dialog').first().waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').first().waitFor({ state: 'hidden' });
  });

  it('types into a field', async () => {
    await open('/fields');
    const field = page.locator('main input').first();
    await field.fill('Ljubljana');
    assert.equal(await field.inputValue(), 'Ljubljana');
  });

  it('opens again where it was closed', async () => {
    await app.evaluate(({ BrowserWindow }) =>
      BrowserWindow.getAllWindows()[0]?.setBounds({ x: 60, y: 70, width: 700, height: 500 }),
    );
    await page.waitForTimeout(300);
    const boundsOf = async (): Promise<unknown> =>
      app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0]?.getNormalBounds());
    const closed = await boundsOf();
    await app.close();
    assert.deepEqual(
      JSON.parse(readFileSync(path.join(settings, 'window.json'), 'utf8')).bounds,
      closed,
    );

    app = await launch();
    page = await app.firstWindow();
    await page.locator('main').last().waitFor();
    assert.deepEqual(await boundsOf(), closed);
  });
});
