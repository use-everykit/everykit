import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Notice, numberFormatter, Text, usePlaceStyle, type Tone } from '../base';
import {
  contrast,
  fromOklch,
  toOklch,
  useLabels,
  useLocale,
  useTheme,
  withContrast,
  type Labels,
  type Oklch,
} from '../theme';
import { Slider } from './Slider';

interface ColorMixerProps {
  /** A hex color like #4a1942. */
  readonly value: string;
  readonly onChange: (color: string) => void;
  /** The color of the text on top of it, also as a hex color. */
  readonly against: string;
  /** A few words to see on the color, such as the title of a card. */
  readonly sample: string;
}

interface SwatchProps extends Pick<ColorMixerProps, 'against' | 'sample'> {
  readonly color: string;
}

interface Verdict {
  readonly tone: Tone;
  readonly text: string;
}

/** What WCAG asks for in normal text, and in large text. */
const READABLE: number = 4.5;
const READABLE_WHEN_LARGE: number = 3;
/** The strongest color that a screen can show in every hue is a little below this. */
const MAX_CHROMA: number = 0.25;
const PERCENT: number = 100;
const FULL_TURN: number = 360;
const LIGHT: number = 0.6;

const verdictOn = (ratio: number, locale: string, labels: Labels): Verdict => {
  // Rounded down, so that a color that just fails does not show the number that passes.
  const text = numberFormatter(locale, { maximumFractionDigits: 1 }).format(
    Math.floor(ratio * 10) / 10,
  );
  if (ratio >= READABLE) return { tone: 'good', text: labels.colorReadable(text) };
  return ratio >= READABLE_WHEN_LARGE
    ? { tone: 'warn', text: labels.colorTitlesOnly(text) }
    : { tone: 'bad', text: labels.colorUnreadable(text) };
};

const Swatch: FC<SwatchProps> = ({ color, against, sample }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View style={[styles.swatch, place, { backgroundColor: color, borderColor: colors.line }]}>
      <Text variant="title" style={{ color: against }}>
        {sample}
      </Text>
      <Text style={{ color: against }}>{color}</Text>
    </View>
  );
};

/** Mixes a color and tells whether text on it can be read. */
const ColorMixer: FC<ColorMixerProps> = ({ value, onChange, against, sample }) => {
  const labels = useLabels();
  const locale = useLocale();
  // Hex loses the hue of a gray and clips strong colors, so the slider values are kept here.
  const [mixed, setMixed] = useState<Oklch>(toOklch(value));
  const color = fromOklch(mixed) === value ? mixed : toOklch(value);
  const { tone, text } = verdictOn(contrast(value, against), locale, labels);

  const change = (part: Partial<Oklch>): void => {
    const next = { ...color, ...part };
    setMixed(next);
    onChange(fromOklch(next));
  };

  const fix = (): void =>
    onChange(
      withContrast(
        color,
        against,
        READABLE,
        toOklch(against).lightness > LIGHT ? 'darker' : 'lighter',
      ),
    );

  return (
    <View style={styles.mixer}>
      <Group>
        <Swatch color={value} against={against} sample={sample} />
        <Notice tone={tone} icon={tone === 'good' ? 'check' : 'warn'}>
          {text}
        </Notice>
        {tone !== 'good' && (
          <Button variant="secondary" onPress={fix}>
            {labels.fixColor}
          </Button>
        )}
      </Group>
      <View>
        <Slider
          label={labels.lightness}
          value={Math.round(color.lightness * PERCENT)}
          onChange={(lightness) => change({ lightness: lightness / PERCENT })}
        />
        <Slider
          label={labels.colorStrength}
          value={Math.round((color.chroma / MAX_CHROMA) * PERCENT)}
          onChange={(strength) => change({ chroma: (strength / PERCENT) * MAX_CHROMA })}
        />
        <Slider
          label={labels.hue}
          value={Math.round(color.hue + FULL_TURN) % FULL_TURN}
          max={FULL_TURN - 1}
          onChange={(hue) => change({ hue })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mixer: { gap: 14 },
  swatch: {
    minHeight: 132,
    justifyContent: 'space-between',
    gap: 12,
    borderWidth: 1.5,
    padding: 18,
  },
});

export { ColorMixer, type ColorMixerProps };
