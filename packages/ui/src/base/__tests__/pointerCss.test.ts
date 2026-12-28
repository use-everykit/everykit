import { contrast, createTheme, themes, type Colors, type Theme } from '../../theme';
import { pointerCss } from '../pointerCss';

/** What parts that can be pressed are filled with. */
const FILLS = ['canvas', 'surface', 'tint', 'primary', 'accent', 'bad', 'badTint', 'ink'] as const;

const all: readonly Theme[] = [...Object.values(themes), createTheme({ brand: '#1f3fbf' })];

const schemes: readonly Colors[] = all.flatMap(({ light, dark }) => [light, dark]);

describe('pointerCss', () => {
  it('draws a ring that shows on every fill of every theme', () => {
    const faint = schemes.flatMap((colors) =>
      FILLS.filter(
        (fill) =>
          Math.max(contrast(colors.primary, colors[fill]), contrast(colors.canvas, colors[fill])) <
          3,
      ),
    );

    expect(faint).toEqual([]);
  });

  it('keeps the two lines of the ring apart', () => {
    schemes.forEach(({ primary, canvas }) => {
      expect(contrast(primary, canvas)).toBeGreaterThanOrEqual(3);
    });
  });

  it('shows the ring to keyboards and the other look to mice only', () => {
    const css = pointerCss(themes.moss.light);

    expect(css).toContain(`:focus-visible::after`);
    expect(css.slice(0, css.indexOf('@media (hover: hover)'))).not.toContain('background');
  });
});
