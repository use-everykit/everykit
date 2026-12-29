import { contrast } from '../color';
import { type ColorName, type Colors } from '../colors';
import { createTheme } from '../createTheme';
import { extendTheme } from '../extendTheme';
import { themes } from '../themes';

const TEXT_CONTRAST: number = 4.5;

const TEXT_PAIRS: readonly (readonly [text: ColorName, background: ColorName])[] = [
  ['ink', 'canvas'],
  ['ink', 'surface'],
  ['muted', 'canvas'],
  ['muted', 'surface'],
  ['onPrimary', 'primary'],
  ['onTint', 'tint'],
  ['onAccent', 'accent'],
  ['good', 'goodTint'],
  ['warn', 'warnTint'],
  ['bad', 'badTint'],
  ['onBad', 'bad'],
  ['note', 'noteTint'],
  ['ink', 'tint'],
  ['primary', 'canvas'],
  ['good', 'canvas'],
  ['good', 'surface'],
  ['bad', 'canvas'],
  ['bad', 'surface'],
  ['warn', 'canvas'],
  ['canvas', 'ink'],
];

const BRANDS: readonly string[] = [
  '#000000',
  '#ffffff',
  '#808080',
  '#ff0000',
  '#ffee00',
  '#00ff66',
  '#0044ff',
  '#4a1942',
];

describe('createTheme', () => {
  it.each(BRANDS)('keeps text readable for the brand color %s', (brand) => {
    const { light, dark } = createTheme({ brand });
    for (const colors of [light, dark]) {
      for (const [text, background] of TEXT_PAIRS) {
        expect(contrast(colors[text], colors[background])).toBeGreaterThanOrEqual(TEXT_CONTRAST);
      }
    }
  });

  it('changes only the corners it is given', () => {
    const { corners } = createTheme({ brand: '#4a1942', corners: { outer: 8 } });
    expect(corners).toEqual({ outer: 8, joined: 4 });
  });

  it('leaves a color alone that is undefined', () => {
    const changes: Partial<Colors> = {};
    Reflect.set(changes, 'canvas', undefined);
    expect(extendTheme(themes.cobalt, { light: changes }).light).toEqual(themes.cobalt.light);
  });

  it('takes any color for light and for dark', () => {
    const plain = createTheme({ brand: '#4a1942' });
    const theme = createTheme({
      brand: '#4a1942',
      light: { canvas: '#fffaf1', scrim: 'rgba(74, 25, 66, 0.6)' },
      dark: { line: '#888888' },
    });

    expect(theme.light).toEqual({
      ...plain.light,
      canvas: '#fffaf1',
      scrim: 'rgba(74, 25, 66, 0.6)',
    });
    expect(theme.dark).toEqual({ ...plain.dark, line: '#888888' });
  });

  it('reads short hex colors', () => {
    expect(createTheme({ brand: '#1ae' })).toEqual(createTheme({ brand: '#11aaee' }));
  });

  it('rejects a color it cannot read', () => {
    expect(() => createTheme({ brand: 'purple' })).toThrow('"purple" is not a color like #4a1942.');
  });
});

describe('extendTheme', () => {
  it('replaces text that a new fill makes hard to read', () => {
    const { light } = extendTheme(themes.cobalt, { light: { primary: '#ffd400', bad: '#ffb3b3' } });

    expect(light.onPrimary).toBe(themes.cobalt.light.ink);
    expect(light.onBad).toBe(themes.cobalt.light.ink);
    expect(light.onTint).toBe(themes.cobalt.light.onTint);
  });

  it.each(['#777777', '#808080', '#ff0000', '#00ff00', '#ffffff', '#000000'])(
    'finds text for %s in every theme',
    (primary) => {
      Object.values(themes).forEach((theme) => {
        const { light, dark } = extendTheme(theme, { light: { primary }, dark: { primary } });
        expect(contrast(light.onPrimary, primary)).toBeGreaterThanOrEqual(TEXT_CONTRAST);
        expect(contrast(dark.onPrimary, primary)).toBeGreaterThanOrEqual(TEXT_CONTRAST);
      });
    },
  );

  it('keeps text that is still readable, that is given, or that it cannot check', () => {
    const { onPrimary } = themes.moss.light;
    const primaries = [
      { primary: '#003366' },
      { primary: '#ffee00', onPrimary: '#ffffff' },
      { primary: 'var(--primary)' },
    ];

    expect(primaries.map((light) => extendTheme(themes.moss, { light }).light.onPrimary)).toEqual([
      onPrimary,
      '#ffffff',
      onPrimary,
    ]);
  });

  it('leaves the rest and the theme itself alone', () => {
    const before = structuredClone(themes.iris);
    const theme = extendTheme(themes.iris, { corners: { outer: 6 }, dark: { canvas: '#000' } });

    expect(theme.light).toEqual(before.light);
    expect(theme.dark).toEqual({ ...before.dark, canvas: '#000' });
    expect(theme.corners).toEqual({ outer: 6, joined: before.corners.joined });
    expect(themes.iris).toEqual(before);
  });
});

describe('themes', () => {
  it.each(Object.entries(themes))('%s has readable text', (_name, { light, dark }) => {
    for (const colors of [light, dark]) {
      for (const [text, background] of TEXT_PAIRS) {
        expect(contrast(colors[text], colors[background])).toBeGreaterThanOrEqual(TEXT_CONTRAST);
      }
    }
  });
});
