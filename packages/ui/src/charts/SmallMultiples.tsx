import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber, useRoom } from '../base';
import { useLabels, useTheme } from '../theme';

interface SmallChart {
  readonly label: string;
  readonly values: readonly number[];
}

interface SmallMultiplesProps {
  /** All of them are drawn on one scale, so that they can be compared. */
  readonly charts: readonly SmallChart[];
  readonly format?: (value: number) => string;
}

const HEIGHT: number = 84;
const GAP: number = 16;

/** Below this width the names no longer fit three times next to each other. */
const ROOM_FOR_THREE: number = 270;

const SmallMultiples: FC<SmallMultiplesProps> = ({ charts, format: ownFormat }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const highest = Math.max(...charts.flatMap(({ values }) => values));

  return (
    <View onLayout={onLayout} style={styles.charts}>
      {charts.map(({ label, values }) => {
        const top = Math.max(...values);
        const detail = labels.upTo(format(top));
        return (
          <View
            key={label}
            accessible
            role="img"
            aria-label={`${label}, ${detail}`}
            style={room < ROOM_FOR_THREE ? styles.half : styles.third}
          >
            <View style={[styles.bars, { borderColor: colors.ink }]}>
              {values.map((value, index) => (
                <View
                  key={index}
                  style={[
                    styles.bar,
                    {
                      height: highest === 0 ? 0 : (value / highest) * HEIGHT,
                      backgroundColor: index === values.indexOf(top) ? colors.primary : colors.line,
                    },
                  ]}
                />
              ))}
            </View>
            <Text variant="label" style={styles.name}>
              {label}
            </Text>
            <Text variant="small" color="muted">
              {detail}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  charts: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -GAP / 2, rowGap: 14 },
  third: { width: '33.33%', paddingHorizontal: GAP / 2 },
  half: { width: '50%', paddingHorizontal: GAP / 2 },
  bars: {
    height: HEIGHT + 2,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    borderBottomWidth: 2,
  },
  bar: { flex: 1, minHeight: 1, borderTopStartRadius: 2, borderTopEndRadius: 2 },
  name: { paddingTop: 6 },
});

const MemoSmallMultiples = memo(SmallMultiples);

export { MemoSmallMultiples as SmallMultiples, type SmallChart, type SmallMultiplesProps };
