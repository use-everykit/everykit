/** Lightness from 0 to 1, chroma, and hue in degrees. */
interface Oklch {
  readonly lightness: number;
  readonly chroma: number;
  readonly hue: number;
}

type Rgb = readonly [red: number, green: number, blue: number];

const HEX_COLOR: RegExp = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;
const LIGHTNESS_STEP: number = 0.01;

const toLinear = (channel: number): number =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const toGamma = (channel: number): number =>
  channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;

/** Themes may also hold names, `rgb()` or CSS variables, which nothing can be worked out from. */
const isHex = (color: string): boolean => HEX_COLOR.test(color);

const parseHex = (hex: string): Rgb => {
  if (!isHex(hex)) throw new Error(`"${hex}" is not a color like #4a1942.`);
  const digits = hex.length === 4 ? hex.replace(/[\da-f]/gi, '$&$&') : hex;
  const value = parseInt(digits.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

const formatHex = (rgb: Rgb): string => {
  const pairs = rgb.map((channel) =>
    Math.round(Math.min(1, Math.max(0, channel)) * 255)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${pairs.join('')}`;
};

const luminance = (hex: string): number => {
  const [red, green, blue] = parseHex(hex);
  return 0.2126 * toLinear(red) + 0.7152 * toLinear(green) + 0.0722 * toLinear(blue);
};

/** The WCAG contrast ratio, from 1 to 21. */
const contrast = (first: string, second: string): number => {
  const one = luminance(first);
  const two = luminance(second);
  return (Math.max(one, two) + 0.05) / (Math.min(one, two) + 0.05);
};

/** `share` is how much of the first color goes in, from 0 to 1. */
const mix = (first: string, second: string, share: number): string => {
  const [red, green, blue] = parseHex(first);
  const [otherRed, otherGreen, otherBlue] = parseHex(second);
  const blend = (one: number, two: number): number => one * share + two * (1 - share);
  return formatHex([blend(red, otherRed), blend(green, otherGreen), blend(blue, otherBlue)]);
};

const toOklch = (hex: string): Oklch => {
  const [gammaRed, gammaGreen, gammaBlue] = parseHex(hex);
  const red = toLinear(gammaRed);
  const green = toLinear(gammaGreen);
  const blue = toLinear(gammaBlue);
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    chroma: Math.hypot(a, b),
    hue: (Math.atan2(b, a) * 180) / Math.PI,
  };
};

const toLinearRgb = ({ lightness, chroma, hue }: Oklch): Rgb => {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

/** Lowers the chroma until the color fits in sRGB. */
const fromOklch = (color: Oklch): string => {
  let { chroma } = color;
  let rgb = toLinearRgb(color);
  while (chroma > 0.002 && rgb.some((channel) => channel < -0.0005 || channel > 1.0005)) {
    chroma *= 0.94;
    rgb = toLinearRgb({ ...color, chroma });
  }
  const [red, green, blue] = rgb;
  return formatHex([toGamma(red), toGamma(green), toGamma(blue)]);
};

/** Shifts the lightness until the color has at least `ratio` contrast with the background. */
const withContrast = (
  color: Oklch,
  background: string,
  ratio: number,
  direction: 'darker' | 'lighter',
): string => {
  const step = direction === 'darker' ? -LIGHTNESS_STEP : LIGHTNESS_STEP;
  let { lightness } = color;
  let hex = fromOklch(color);
  while (contrast(hex, background) < ratio && lightness > 0 && lightness < 1) {
    lightness += step;
    hex = fromOklch({ ...color, lightness });
  }
  return hex;
};

export { contrast, fromOklch, isHex, mix, toOklch, withContrast, type Oklch };
