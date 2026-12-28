import { memo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

import { LeftToRight, Text, useNumber } from '../base';
import { Icon } from '../icons';
import { useTheme } from '../theme';
import { AxisText } from './AxisText';
import { dialPath, pointOnDial } from './dial';
import { shareIn } from './scales';

interface GaugeProps {
  readonly label: string;
  readonly value: number;
  readonly min?: number;
  readonly max: number;
  /** Where the value should be. */
  readonly good: readonly [from: number, to: number];
  /** Adds the unit, as in "1.4 bar". */
  readonly format?: (value: number) => string;
  /** Such as "Boiler is fine between 1 and 2". */
  readonly detail: string;
}

const WIDTH: number = 276;
const HEIGHT: number = 166;
const THICKNESS: number = 28;
const CENTER = { x: WIDTH / 2, y: 148 };
const RADIUS: number = 118;
/** Keeps the bands of the dial apart. */
const GAP: number = 0.006;

const Gauge: FC<GaugeProps> = ({ label, value, min = 0, max, good, format: ownFormat, detail }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const [width, setWidth] = useState<number>(WIDTH);
  const scale = Math.min(1, width / WIDTH);
  const [from, to] = good;
  const isGood = value >= from && value <= to;
  const shareOf = (amount: number): number =>
    Math.min(1, Math.max(0, shareIn({ low: min, high: max }, amount)));
  const tip = pointOnDial(CENTER, RADIUS + 24, shareOf(value));
  const tail = pointOnDial(CENTER, RADIUS - 40, shareOf(value));

  const bands = [
    { start: 0, end: shareOf(from) - GAP, color: colors.tint },
    { start: shareOf(from) + GAP, end: shareOf(to) - GAP, color: colors.good },
    { start: shareOf(to) + GAP, end: 1, color: colors.tint },
  ];

  return (
    <View
      accessible
      role="meter"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${format(value)}, ${detail}`}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={styles.gauge}
    >
      <LeftToRight
        style={[
          styles.dial,
          scale < 1 && {
            transform: [{ scale }],
            marginHorizontal: ((scale - 1) * WIDTH) / 2,
            marginVertical: ((scale - 1) * HEIGHT) / 2,
          },
        ]}
      >
        <Svg width={WIDTH} height={HEIGHT}>
          {bands
            .filter(({ start, end }) => end > start)
            .map(({ start, end, color }) => (
              <Path
                key={start}
                d={dialPath(CENTER, RADIUS, start, end)}
                fill="none"
                stroke={color}
                strokeWidth={THICKNESS}
              />
            ))}
          <Line
            x1={tail.x}
            y1={tail.y}
            x2={tip.x}
            y2={tip.y}
            stroke={colors.ink}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </Svg>
        {good.map((edge) => {
          const { x, y } = pointOnDial(CENTER, RADIUS + 31, shareOf(edge));
          return (
            <AxisText key={edge} style={[styles.edge, { left: x - 25, top: y - 11 }]}>
              {edge}
            </AxisText>
          );
        })}
        <Text
          variant="display"
          role="none"
          adjustsFontSizeToFit
          numberOfLines={1}
          style={styles.value}
        >
          {format(value)}
        </Text>
        <View style={styles.ends}>
          <AxisText style={styles.end}>{min}</AxisText>
          <AxisText style={styles.end}>{max}</AxisText>
        </View>
      </LeftToRight>
      <View style={styles.detail}>
        <Icon name={isGood ? 'check' : 'warn'} size={19} color={isGood ? 'ink' : 'bad'} />
        <Text color={isGood ? 'ink' : 'bad'} style={styles.words}>
          {detail}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gauge: { alignItems: 'center', gap: 6 },
  dial: { width: WIDTH, paddingTop: 12 },
  edge: { position: 'absolute', width: 50, textAlign: 'center', marginTop: 12 },
  value: {
    position: 'absolute',
    bottom: 34,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 38,
  },
  ends: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -16 },
  end: { width: 40, textAlign: 'center' },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  words: { flexShrink: 1 },
});

const MemoGauge = memo(Gauge);

export { MemoGauge as Gauge, type GaugeProps };
