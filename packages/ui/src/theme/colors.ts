import { fromOklch, mix, toOklch, withContrast } from './color';

/** The colors that light and dark are both made from. */
interface Palette {
  readonly deep: string;
  readonly tone: string;
  readonly spark: string;
  readonly soft: string;
  readonly text: string;
  readonly quiet: string;
  readonly edge: string;
  /** The main color on dark. `spark` when left out. */
  readonly glow?: string;
}

interface Colors {
  /** Behind everything. */
  readonly canvas: string;
  /** Behind fields, rows and cards. */
  readonly surface: string;
  readonly ink: string;
  readonly muted: string;
  readonly line: string;
  readonly primary: string;
  readonly onPrimary: string;
  readonly tint: string;
  readonly onTint: string;
  readonly accent: string;
  readonly onAccent: string;
  readonly good: string;
  readonly goodTint: string;
  readonly warn: string;
  readonly warnTint: string;
  readonly bad: string;
  readonly onBad: string;
  readonly badTint: string;
  readonly note: string;
  readonly noteTint: string;
  /** Dims the page behind dialogs, sheets and the menu of a long press. */
  readonly scrim: string;
  /** Drawn over a button that is under the mouse, so it has to be faint. */
  readonly hover: string;
}

/** The colors for text and icons. */
type ColorName = Exclude<keyof Colors, 'scrim' | 'hover'>;

const WHITE: string = '#ffffff';
const BLACK: string = '#000000';
const SCRIM: string = 'rgba(0, 0, 0, 0.5)';
/** Shows on light and on dark, so it needs no color for each background. */
const HOVER: string = 'rgba(128, 128, 128, 0.1)';

const createPalette = (brand: string, accent?: string): Palette => {
  const { lightness, chroma, hue } = toOklch(brand);
  const atMost = (limit: number): number => Math.min(limit, chroma);
  const text = fromOklch({ lightness: 0.22, chroma: atMost(0.05), hue });
  const soft = fromOklch({ lightness: 0.97, chroma: atMost(0.008), hue });
  const spark =
    accent === undefined ? { lightness: 0.86, chroma: 0.1, hue: hue + 90 } : toOklch(accent);
  return {
    deep: withContrast({ lightness: Math.min(lightness, 0.5), chroma, hue }, WHITE, 6, 'darker'),
    tone: fromOklch({ lightness: 0.92, chroma: atMost(0.03), hue }),
    spark: withContrast(spark, text, 8, 'lighter'),
    soft,
    text,
    quiet: withContrast({ lightness: 0.52, chroma: atMost(0.035), hue }, soft, 5, 'darker'),
    edge: withContrast({ lightness: 0.72, chroma: atMost(0.035), hue }, WHITE, 3, 'darker'),
  };
};

const lightColors = ({ deep, tone, spark, soft, text, quiet, edge }: Palette): Colors => ({
  canvas: WHITE,
  surface: soft,
  ink: text,
  muted: quiet,
  line: edge,
  primary: deep,
  onPrimary: WHITE,
  tint: tone,
  onTint: deep,
  accent: spark,
  onAccent: text,
  good: '#1c6b38',
  goodTint: '#dcf1d6',
  warn: '#7a4700',
  warnTint: '#ffe6b8',
  bad: '#b0201b',
  onBad: WHITE,
  badTint: '#ffdfda',
  note: '#1b4f9c',
  noteTint: '#dce8ff',
  scrim: SCRIM,
  hover: HOVER,
});

const darkColors = ({ tone, spark, soft, text, quiet, edge, glow }: Palette): Colors => ({
  canvas: mix(text, BLACK, 0.62),
  surface: mix(text, WHITE, 0.9),
  ink: soft,
  muted: mix(tone, quiet, 0.72),
  line: mix(edge, text, 0.8),
  primary: glow ?? spark,
  onPrimary: text,
  tint: mix(text, WHITE, 0.76),
  onTint: tone,
  accent: glow === undefined ? tone : spark,
  onAccent: text,
  good: '#9be3a6',
  goodTint: '#16381f',
  warn: '#ffcf7d',
  warnTint: '#45300a',
  bad: '#ffa79e',
  onBad: '#45100c',
  badTint: '#521914',
  note: '#a9c8ff',
  noteTint: '#18315c',
  scrim: SCRIM,
  hover: HOVER,
});

export {
  BLACK,
  createPalette,
  darkColors,
  lightColors,
  WHITE,
  type ColorName,
  type Colors,
  type Palette,
};
