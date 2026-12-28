import { contrast } from '../color';
import { type ColorName } from '../colors';
import { createTheme } from '../createTheme';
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

  it('rejects a color it cannot read', () => {
    expect(() => createTheme({ brand: 'purple' })).toThrow('"purple" is not a color like #4a1942.');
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
