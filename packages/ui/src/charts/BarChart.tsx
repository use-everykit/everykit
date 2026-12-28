import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNumber } from '../base';
import { useTheme } from '../theme';
import { AxisText } from './AxisText';

interface Bar {
  readonly label: string;
  readonly value: number;
}

interface BarChartProps {
  readonly label: string;
  readonly data: readonly Bar[];
  /** The label of the bar that stands out. */
  readonly highlight?: string;
  /** Adds the unit where the values are read aloud. */
  readonly format?: (value: number) => string;
}

const HEIGHT: number = 125;

const BarChart: FC<BarChartProps> = ({ label, data, highlight, format: ownFormat }) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const highest = Math.max(...data.map(({ value }) => value));
  const words = data.map((bar) => `${bar.label} ${format(bar.value)}`).join(', ');

  return (
    <View accessible role="img" aria-label={`${label}: ${words}`} style={styles.chart}>
      {data.map((bar) => (
        <View key={bar.label} style={styles.column}>
          <View
            style={[
              styles.bar,
              {
                height: highest === 0 ? 0 : (bar.value / highest) * HEIGHT,
                backgroundColor: bar.label === highlight ? colors.primary : colors.tint,
              },
            ]}
          />
          <AxisText weight={bar.label === highlight ? 'semibold' : 'regular'} style={styles.label}>
            {bar.label}
          </AxisText>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 7 },
  column: { flex: 1, gap: 8 },
  bar: {
    minHeight: 3,
    borderTopStartRadius: 11,
    borderTopEndRadius: 11,
    borderBottomStartRadius: 4,
    borderBottomEndRadius: 4,
  },
  label: { textAlign: 'center' },
});

const MemoBarChart = memo(BarChart);

export { MemoBarChart as BarChart, type Bar, type BarChartProps };
