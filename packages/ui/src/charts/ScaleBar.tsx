import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber, type Tone } from '../base';
import { Tag } from '../content';
import { Icon, type IconName } from '../icons';
import { useTheme, type ColorName } from '../theme';
import { AlongTrack } from './AlongTrack';
import { AxisText } from './AxisText';
import { shareIn } from './scales';

interface ScaleBand {
  readonly label: string;
  /** Where the next band starts, or where the scale ends. */
  readonly until: number;
  /** Counts `until` itself as part of this band. */
  readonly includesEnd?: boolean;
  readonly tone: Tone;
  readonly icon?: IconName;
}

interface ScaleBarProps {
  readonly label: string;
  readonly value: number;
  readonly min?: number;
  /** From the lowest to the highest. */
  readonly bands: readonly ScaleBand[];
  /** Adds the unit, as in "22 µg/L". */
  readonly format?: (value: number) => string;
}

const BAND_COLORS: Readonly<Record<Tone, ColorName>> = {
  neutral: 'tint',
  good: 'good',
  warn: 'warnTint',
  bad: 'badTint',
  note: 'noteTint',
};

const ScaleBar: FC<ScaleBarProps> = ({ label, value, min = 0, bands, format: ownFormat }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const max = bands.at(-1)?.until ?? min;
  const band =
    bands.find(
      ({ until, includesEnd = false }) => value < until || (includesEnd && value === until),
    ) ?? bands.at(-1);
  const shareOf = (amount: number): number => shareIn({ low: min, high: max }, amount);

  return (
    <View
      accessible
      role="meter"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={band === undefined ? format(value) : `${format(value)}, ${band.label}`}
    >
      <Text variant="title">{format(value)}</Text>
      {band !== undefined && (
        <Tag tone={band.tone} {...(band.icon !== undefined && { icon: band.icon })}>
          {band.label}
        </Tag>
      )}
      <View style={styles.pointers}>
        <AlongTrack share={shareOf(value)}>
          <Icon name="down" size={22} />
        </AlongTrack>
      </View>
      <View style={styles.bar}>
        {bands.map(({ label: name, until, tone }, index) => (
          <View
            key={name}
            style={{
              flex: shareOf(until) - shareOf(bands[index - 1]?.until ?? min),
              backgroundColor: colors[BAND_COLORS[tone]],
              borderRadius: 3,
            }}
          />
        ))}
      </View>
      <View style={styles.edges}>
        {bands.slice(0, -1).map(({ label: name, until }) => (
          <AlongTrack key={name} share={shareOf(until)}>
            <AxisText style={styles.edge}>{until}</AxisText>
          </AlongTrack>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pointers: { height: 34, marginTop: 4 },
  edge: { width: 60, textAlign: 'center' },
  bar: { height: 30, flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 11 },
  edges: { height: 28 },
});

const MemoScaleBar = memo(ScaleBar);

export { MemoScaleBar as ScaleBar, type ScaleBand, type ScaleBarProps };
