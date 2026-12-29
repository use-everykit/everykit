import './asWeb';

import { renderToStaticMarkup } from 'react-dom/server';

import { DirectionContext, extendTheme, ThemeProvider, themes, type Scheme } from '../../theme';
import { DirectionRoot } from '../DirectionRoot';
import { WebStyles } from '../WebStyles';

const cssOf = (scheme: Scheme, isNested: boolean = false): string =>
  renderToStaticMarkup(
    <DirectionContext value={isNested ? 'ltr' : undefined}>
      <ThemeProvider theme={themes.moss} scheme={scheme}>
        <WebStyles />
      </ThemeProvider>
    </DirectionContext>,
  );

describe('WebStyles', () => {
  it.each<Scheme>(['light', 'dark'])('tells the browser that the page is %s', (scheme) => {
    const css = cssOf(scheme);

    expect(css).toContain(`color-scheme: ${scheme}`);
    expect(css).toContain(`scrollbar-color: ${themes.moss[scheme].line} transparent`);
  });

  it('leaves the page alone when it is a part of it', () => {
    const css = cssOf('dark', true);

    expect(css).not.toContain('color-scheme');
    expect(css).toContain(':focus-visible');
  });

  it('gives a theme inside another one its own ring and hover color', () => {
    const theme = extendTheme(themes.moss, { light: { hover: 'rgba(0, 0, 255, 0.2)' } });
    const page = renderToStaticMarkup(
      <ThemeProvider theme={themes.brick} scheme="light">
        <DirectionRoot>
          <ThemeProvider theme={theme} scheme="light">
            <DirectionRoot>{null}</DirectionRoot>
          </ThemeProvider>
        </DirectionRoot>
      </ThemeProvider>,
    );

    expect(page).toContain(`--everykit-primary:${themes.brick.light.primary}`);
    expect(page).toContain(`--everykit-primary:${themes.moss.light.primary}`);
    expect(page).toContain('--everykit-hover:rgba(0, 0, 255, 0.2)');
  });
});
