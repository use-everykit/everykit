import { type FC } from 'react';

import { Bullets, Code, Guide, Prose, Section, Step } from '@/components';

const APP_JSON = `
{
  "expo": {
    "web": {
      "output": "static"
    }
  }
}
`;

const MAIN = `
const { app, BrowserWindow, net, protocol, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const pages = path.join(__dirname, '../dist');

/** The pages may load only their own scripts, and talk to servers over https. */
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https: data: blob:",
  "connect-src 'self' https:",
].join('; ');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

/** \`/orders\` is the file \`orders.html\`, as on a web server. */
const findFile = (address) => {
  const file = path.join(pages, decodeURIComponent(new URL(address).pathname));
  const isPage = (candidate) =>
    candidate.startsWith(pages + path.sep) &&
    fs.statSync(candidate, { throwIfNoEntry: false })?.isFile();
  return [file, \`\${file}.html\`, path.join(file, 'index.html')].find(isPage);
};

const openWindow = () => {
  const window = new BrowserWindow({ width: 1200, height: 800 });

  // Links to other sites open in the browser.
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  window.webContents.on('will-navigate', (event) => {
    if (event.url.startsWith('app://bakery/')) return;
    event.preventDefault();
    if (event.url.startsWith('https://')) shell.openExternal(event.url);
  });
  window.loadURL('app://bakery/');
};

app.whenReady().then(() => {
  protocol.handle('app', async (request) => {
    const file = findFile(request.url) ?? path.join(pages, '+not-found.html');
    const { body, headers } = await net.fetch(pathToFileURL(file).href);
    const answer = new Headers(headers);
    answer.set('Content-Security-Policy', policy);
    return new Response(body, { headers: answer });
  });
  openWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) openWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
`;

const BUILDER = `
appId: com.example.bakery
productName: Bakery
directories:
  output: release
files:
  - electron
  - dist
  - '!node_modules'
extraMetadata:
  main: electron/main.js
  homepage: https://bakery.example
win:
  target: nsis
linux:
  target: [AppImage, deb]
  category: Office
  maintainer: Bakery
mac:
  target: dmg
`;

const SCRIPTS = `
{
  "scripts": {
    "desktop": "expo export --platform web && electron electron/main.js",
    "desktop:mac": "expo export --platform web && electron-builder --mac",
    "desktop:linux": "expo export --platform web && electron-builder --linux",
    "desktop:windows": "expo export --platform web && electron-builder --windows"
  }
}
`;

const WindowsAndLinuxScreen: FC = () => (
  <Guide path="/platforms/windows-and-linux">
    <Section title="How it works">
      <Prose>
        [Electron](https://www.electronjs.org) puts the web version of your app in a window of its
        own, with an installer, an icon and a menu. It brings its own browser, so the app looks the
        same on Windows, Linux and the Mac. Nothing in your screens changes, and Everykit needs no
        extra package.
      </Prose>
      <Prose>
        In the code the app is a website: `Platform.OS` is `web`. Mouse, keyboard and focus rings
        work as on [the web](/platforms/web).
      </Prose>
    </Section>
    <Section title="Add it to an Expo app">
      <Prose>
        Start with an app that runs with `npx expo start --web`. [New project](/guides/new-project)
        makes one, and [Web](/platforms/web) adds the web to a phone app.
      </Prose>
      <Step number={1} title="Write the pages as files">
        <Code title="app.json">{APP_JSON}</Code>
        <Prose>
          New Expo projects have `server` here. That needs a server for every page, and an installed
          app has none.
        </Prose>
      </Step>
      <Step number={2} title="Add Electron">
        <Code title="Terminal">npm install --save-dev electron electron-builder</Code>
      </Step>
      <Step number={3} title="Open the window">
        <Code title="electron/main.js">{MAIN}</Code>
        <Prose>
          The pages get an address of their own, `app://bakery/`, because links and fonts of an
          exported site do not work from a `file://` address.
        </Prose>
      </Step>
      <Step number={4} title="Describe the installers">
        <Code title="electron-builder.yml">{BUILDER}</Code>
        <Prose>
          `!node_modules` keeps your packages out of the app. The exported pages already contain
          what they need. Add your icon as `build/icon.png`, at least 512 pixels wide.
        </Prose>
      </Step>
      <Step number={5} title="Add the commands">
        <Code title="package.json">{SCRIPTS}</Code>
      </Step>
      <Step number={6} title="Run it">
        <Code title="Terminal">npm run desktop</Code>
      </Step>
    </Section>
    <Section title="Add it to an app without Expo">
      <Prose>
        Any app that runs on [React Native for Web](https://necolas.github.io/react-native-web/) can
        take the same steps. Build the site with the tool you use, such as Vite or webpack, and
        change `pages` in `electron/main.js` to its folder. If the site has one HTML file for all
        routes, answer with `index.html` in place of `+not-found.html`.
      </Prose>
    </Section>
    <Section title="Build the installers">
      <Code title="Terminal">
        {`
npm run desktop:windows
npm run desktop:linux
npm run desktop:mac
`}
      </Code>
      <Bullets
        items={[
          'Windows gets an installer, Linux an AppImage and a `.deb` package, and the Mac a disk image. They are written to `release`.',
          'A Mac can build all three. For a Mac app you need a Mac.',
          'Add `--x64` or `--arm64` to build for another processor than your own.',
          'Windows warns about an app without a signature, and a Mac refuses to open one that someone downloaded. [Code signing](https://www.electron.build/code-signing) explains the certificates.',
        ]}
      />
    </Section>
    <Section title="On a Mac">
      <Prose>
        The same app also runs on a Mac. There you can choose between Electron and a native app.
        [The page for the Mac](/platforms/mac) compares them.
      </Prose>
    </Section>
    <Section title="Good to know">
      <Bullets
        items={[
          'Scroll bars are always visible on Windows and on many Linux desktops. Everykit gives them the colors of your theme.',
          'People can make the window narrow. [useWindowSize](/hooks/use-window-size) follows it.',
          'Expo packages work when they have a web version. Look for `web` in their documentation.',
          'Each app contains a whole browser. The gallery of Everykit takes about 250 MB on a Mac, and its installers around 110 MB.',
        ]}
      />
      <Prose>
        The [desktop app of the
        gallery](https://github.com/use-everykit/everykit/tree/main/apps/gallery/desktop) goes
        further. It remembers where the window was, has a menu for a right click on text, and brings
        tests that run on Windows, Linux and the Mac.
      </Prose>
    </Section>
    <Section title="Native Windows and Linux apps">
      <Prose>
        Everykit does not support [React Native
        Windows](https://github.com/microsoft/react-native-windows) yet, and React Native has no
        official version for Linux. Electron is the way for both.
      </Prose>
    </Section>
  </Guide>
);

export { WindowsAndLinuxScreen as default };
