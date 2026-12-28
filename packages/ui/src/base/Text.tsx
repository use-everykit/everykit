import { memo, type FC, type ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  Text as NativeText,
  type StyleProp,
  type TextProps as NativeTextProps,
  type TextStyle,
} from 'react-native';

import {
  androidLineHeight,
  fitToScript,
  useFontScale,
  useIsRtl,
  useLocale,
  useScript,
  useTheme,
  type ColorName,
  type Fonts,
} from '../theme';
import { numberFormatter } from './formatters';
import { isAppleTv } from './isAppleTv';
import { SentenceContext } from './sentence';

type TextVariant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'small';
type FontWeight = 'regular' | 'semibold';

interface TextProps extends NativeTextProps {
  /** A lone number is written with the digits of the locale. */
  readonly children?: ReactNode;
  readonly variant?: TextVariant;
  readonly weight?: FontWeight;
  readonly color?: ColorName;
}

const HEADINGS: ReadonlySet<TextVariant> = new Set<TextVariant>(['display', 'title', 'heading']);

/** Browsers take a heading without a level for the title of the whole page. */
const HEADING_LEVEL: Partial<Record<TextVariant, number>> = { display: 1, title: 2, heading: 3 };
const LOWEST_LEVEL: number = 3;

/** Large text needs less room to grow, so it stops earlier than the text around it. */
const LARGEST_SCALE: Partial<Record<TextVariant, number>> = { display: 1.45, title: 1.55 };

/** Browsers take the side from the letters, and a price has none. */
const PAGE_SIDE: TextStyle | undefined = Platform.select<TextStyle>({
  web: { textAlign: 'start' },
});

/**
 * React Native on the Mac does not know `start` and `end`, and puts both on the left. It does swap
 * `left` and `right` on a page that reads from right to left.
 */
const macSide = (style: TextProps['style']): TextStyle | undefined => {
  if (Platform.OS !== 'macos') return undefined;
  const { textAlign = 'start' }: TextStyle = StyleSheet.flatten(style) ?? {};
  if (textAlign === 'start') return { textAlign: 'left' };
  return textAlign === 'end' ? { textAlign: 'right' } : undefined;
};

/**
 * Browsers and iPhones take the direction from the first letter, and skip the ones in isolated parts
 * such as names and times. Without a letter to go by they would start from the left.
 */
const PAGE_ORDER: NativeTextProps & { readonly dir?: 'rtl' } =
  Platform.OS === 'web' ? { dir: 'rtl' } : {};
const RIGHT_TO_LEFT: TextStyle | undefined =
  Platform.OS === 'ios' || Platform.OS === 'macos' ? { writingDirection: 'rtl' } : undefined;
const ISOLATED: RegExp = /[\u2066-\u2068][^\u2069]*\u2069/g;
const LETTER: RegExp = /\p{L}/u;

const hasLetters = (children: ReactNode): boolean => {
  if (typeof children === 'number') return false;
  if (typeof children === 'string') return LETTER.test(children.replace(ISOLATED, ''));
  return !Array.isArray(children) || children.some(hasLetters);
};

/** A lone number can be a year, which has no mark after the thousands. */
const BARE: Intl.NumberFormatOptions = { useGrouping: false, maximumFractionDigits: 20 };

const fontStyle = (fonts: Fonts | undefined, weight: FontWeight): TextStyle =>
  fonts === undefined
    ? { fontWeight: weight === 'semibold' ? '600' : '400' }
    : { fontFamily: fonts[weight] };

/** Keeps the lines of enlarged text as far apart as they should be. */
const lineFit = (
  style: StyleProp<TextStyle>,
  fontScale: number,
  maxScale?: number | null,
): TextStyle | undefined => {
  if (Platform.OS !== 'android' || fontScale <= 1) return undefined;
  const { fontSize, lineHeight }: TextStyle = StyleSheet.flatten(style) ?? {};
  if (fontSize === undefined || lineHeight === undefined) return undefined;
  return { lineHeight: androidLineHeight(lineHeight, fontSize, fontScale, maxScale ?? undefined) };
};

const Text: FC<TextProps> = ({
  variant = 'body',
  weight,
  color = 'ink',
  role = HEADINGS.has(variant) ? 'heading' : undefined,
  maxFontSizeMultiplier = LARGEST_SCALE[variant],
  style,
  children,
  ...textProps
}) => {
  const { colors, fonts } = useTheme();
  const locale = useLocale();
  const script = useScript();
  const fontScale = useFontScale();
  const isMirrored = useIsRtl();
  const needsOrder = isMirrored && !hasLetters(children);
  const isWebHeading = Platform.OS === 'web' && role === 'heading';
  const isStrong = HEADINGS.has(variant) || variant === 'label';

  const look: StyleProp<TextStyle> = [
    styles[variant],
    fontStyle(fonts, weight ?? (isStrong ? 'semibold' : 'regular')),
    { color: colors[color] },
  ];
  const fit = fitToScript([styles[variant], style], script);
  const content =
    typeof children === 'number' ? numberFormatter(locale, BARE).format(children) : children;
  const mayHaveLinks = isAppleTv && typeof content !== 'string';

  return (
    <NativeText
      role={role}
      {...(isWebHeading && { 'aria-level': HEADING_LEVEL[variant] ?? LOWEST_LEVEL })}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      {...(needsOrder && PAGE_ORDER)}
      {...textProps}
      style={[
        PAGE_SIDE,
        needsOrder && RIGHT_TO_LEFT,
        look,
        style,
        macSide(style),
        fit,
        lineFit([styles[variant], style, fit], fontScale, maxFontSizeMultiplier),
      ]}
    >
      {mayHaveLinks ? <SentenceContext value={[look, style]}>{content}</SentenceContext> : content}
    </NativeText>
  );
};

const styles = StyleSheet.create({
  display: { fontSize: 41, lineHeight: 45, letterSpacing: -1.8 },
  title: { fontSize: 28, lineHeight: 33, letterSpacing: -1 },
  heading: { fontSize: 20, lineHeight: 26, letterSpacing: -0.4 },
  body: { fontSize: 17, lineHeight: 24 },
  label: { fontSize: 15, lineHeight: 21 },
  small: { fontSize: 14.5, lineHeight: 20.5 },
});

const MemoText = memo(Text);

export { fontStyle, lineFit, MemoText as Text, type FontWeight, type TextProps, type TextVariant };
