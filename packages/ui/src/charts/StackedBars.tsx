import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, radioKeys, tabStop, useNumber, useStableHandler, type Option } from '../base';
import { useFontScale, useTheme } from '../theme';
import { AxisText } from './AxisText';
import { KeyRow } from './KeyRow';
import { seriesColor } from './series';

interface Stack<Value extends string> extends Option<Value> {
  /** One amount for each of the parts, in the same order. */
  readonly amounts: readonly number[];
}

interface StackedBarsProps<Value extends string> {
  readonly label: string;
  /** What the amounts are, from the bottom of a bar to its top. */
  readonly parts: readonly string[];
  readonly bars: readonly Stack<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
  readonly format?: (amount: number) => string;
  /** For the totals on top of the bars, which have less room. */
  readonly formatTotal?: (amount: number) => string;
}

interface ColumnProps {
  readonly label: string;
  readonly amounts: readonly number[];
  readonly index: number;
  readonly highest: number;
  readonly total: string;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const HEIGHT: number = 160;
/** For the total above the highest bar. */
const ROOM_FOR_TOTAL: number = 32;

const sum = (amounts: readonly number[]): number =>
  amounts.reduce((total, amount) => total + amount, 0);

const Column: FC<ColumnProps> = ({
  label,
  amounts,
  index,
  highest,
  total,
  checked,
  isTabStop,
  onPick,
}) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();
  const height = highest === 0 ? 0 : (sum(amounts) / highest) * HEIGHT;

  return (
    <Choice
      role="radio"
      label={`${label}, ${total}`}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={styles.column}
    >
      <View style={[styles.above, { minHeight: HEIGHT + ROOM_FOR_TOTAL * fontScale }]}>
        <AxisText weight="semibold" numberOfLines={1}>
          {total}
        </AxisText>
        <View style={[styles.stack, { height }]}>
          {amounts.map((amount, part) => (
            <View
              key={part}
              style={[styles.part, { flex: amount, backgroundColor: colors[seriesColor(part)] }]}
            />
          ))}
        </View>
      </View>
      <View style={[styles.name, checked && { backgroundColor: colors.ink }]}>
        <AxisText
          numberOfLines={2}
          style={styles.nameText}
          weight={checked ? 'semibold' : 'regular'}
          color={checked ? 'canvas' : 'ink'}
        >
          {label}
        </AxisText>
      </View>
    </Choice>
  );
};

const MemoColumn = memo(Column);

const StackedBars = <Value extends string>({
  label,
  parts,
  bars,
  value,
  onChange,
  format: ownFormat,
  formatTotal: ownFormatTotal,
}: StackedBarsProps<Value>): ReactElement => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const formatTotal = ownFormatTotal ?? format;
  const highest = Math.max(...bars.map(({ amounts }) => sum(amounts)));
  const stop = tabStop(bars, value);
  const pick = useStableHandler((index: number): void => {
    const bar = bars[index];
    if (bar !== undefined) onChange(bar.value);
  });
  const chosen = bars.find((bar) => bar.value === value);

  return (
    <View style={styles.chart}>
      <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.bars}>
        {bars.map((bar, index) => (
          <MemoColumn
            key={bar.value}
            label={bar.label}
            amounts={bar.amounts}
            index={index}
            highest={highest}
            total={formatTotal(sum(bar.amounts))}
            checked={bar.value === value}
            isTabStop={bar.value === stop}
            onPick={pick}
          />
        ))}
      </View>
      {/* Reversed, so that the key lists the parts as they are stacked. */}
      <View style={styles.key}>
        {parts.map((part, index) => (
          <KeyRow
            key={part}
            label={part}
            amount={format(chosen?.amounts[index] ?? 0)}
            color={seriesColor(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chart: { gap: 8 },
  bars: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  column: { flex: 1, alignItems: 'center', gap: 6 },
  above: { alignSelf: 'stretch', alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  stack: {
    alignSelf: 'stretch',
    flexDirection: 'column-reverse',
    gap: 2,
    overflow: 'hidden',
    borderTopStartRadius: 12,
    borderTopEndRadius: 12,
  },
  part: { borderRadius: 3 },
  name: { borderRadius: 8, minWidth: 44, paddingHorizontal: 2, paddingVertical: 3 },
  nameText: { textAlign: 'center' },
  key: { flexDirection: 'column-reverse' },
});

export { StackedBars, type Stack, type StackedBarsProps };
