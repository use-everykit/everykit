import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { AlongTrack } from './AlongTrack';
import { AxisLabels } from './AxisLabels';
import { PairDot } from './PairDot';

interface DotPair {
  readonly label: string;
  readonly from: number;
  readonly to: number;
}

interface DotPairsProps {
  readonly title: string;
  /** What the two dots are, such as 2021 and 2026. */
  readonly names: { readonly from: string; readonly to: string };
  readonly pairs: readonly DotPair[];
  readonly max: number;
  readonly format?: (value: number) => string;
}

const DotPairs: FC<DotPairsProps> = ({ title, names, pairs, max, format: ownFormat }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View>
      <Text variant="heading">{title}</Text>
      <View style={styles.names}>
        <View style={styles.name}>
          <PairDot hollow />
          <Text variant="label" weight="regular">
            {names.from}
          </Text>
        </View>
        <View style={styles.name}>
          <PairDot />
          <Text variant="label" weight="regular">
            {names.to}
          </Text>
        </View>
      </View>
      {pairs.map(({ label, from, to }) => {
        const change = labels.fromTo(format(from), format(to));
        return (
          <View key={label} accessible aria-label={`${label}: ${change}`} style={styles.pair}>
            <View style={styles.words}>
              <Text weight="semibold" style={styles.label}>
                {label}
              </Text>
              <View style={styles.change}>
                {from !== to && <Icon name={to > from ? 'trend-up' : 'trend-down'} size={19} />}
                <Text style={styles.numbers}>{change}</Text>
              </View>
            </View>
            <View style={styles.track}>
              <View style={[styles.rail, { backgroundColor: colors.line }]} />
              <View style={[StyleSheet.absoluteFill, styles.gap]}>
                <View style={{ flex: Math.min(from, to) / max }} />
                <View
                  style={[
                    styles.between,
                    { flex: Math.abs(to - from) / max, backgroundColor: colors.line },
                  ]}
                />
                <View style={{ flex: 1 - Math.max(from, to) / max }} />
              </View>
              <AlongTrack share={from / max}>
                <PairDot hollow />
              </AlongTrack>
              <AlongTrack share={to / max}>
                <PairDot />
              </AlongTrack>
            </View>
          </View>
        );
      })}
      <AxisLabels labels={[0, max / 2, max].map(format)} />
    </View>
  );
};

const styles = StyleSheet.create({
  names: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20, paddingVertical: 6 },
  name: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pair: { paddingTop: 8 },
  words: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 9 },
  label: { flexGrow: 1 },
  change: { flexDirection: 'row', alignItems: 'center', gap: 9, maxWidth: '100%' },
  numbers: { flexShrink: 1 },
  track: { height: 32, justifyContent: 'center' },
  rail: { height: 1 },
  gap: { flexDirection: 'row', alignItems: 'center' },
  between: { height: 6 },
});

const MemoDotPairs = memo(DotPairs);

export { MemoDotPairs as DotPairs, type DotPair, type DotPairsProps };
