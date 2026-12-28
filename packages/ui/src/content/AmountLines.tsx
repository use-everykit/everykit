import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useMoney } from '../base';

interface AmountLine {
  readonly label: string;
  /** Below zero for a discount. */
  readonly amount: number;
}

interface AmountLinesProps {
  readonly lines: readonly AmountLine[];
  readonly currency: string;
}

interface AmountRowProps extends AmountLine {
  readonly currency: string;
  readonly strong?: boolean;
}

const AmountRow: FC<AmountRowProps> = ({ label, amount, currency, strong = false }) => {
  const money = useMoney(currency);
  const text = strong ? ({ variant: 'heading', role: 'none' } as const) : {};

  return (
    <View style={styles.row}>
      <Text {...text} style={styles.label}>
        {label}
      </Text>
      <Text {...text} style={styles.amount}>
        {money(amount)}
      </Text>
    </View>
  );
};

const AmountLines: FC<AmountLinesProps> = ({ lines, currency }) =>
  lines.map((line) => <AmountRow key={line.label} {...line} currency={currency} />);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  label: { flexShrink: 1 },
  amount: { flexShrink: 0 },
});

export { AmountLines, AmountRow, type AmountLine };
