import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group } from '../base';
import { useLabels } from '../theme';
import { AmountLines, AmountRow, type AmountLine } from './AmountLines';
import { Card } from './Card';

interface ReceiptProps {
  readonly lines: readonly AmountLine[];
  readonly total: number;
  /** A code such as EUR. */
  readonly currency: string;
}

const Receipt: FC<ReceiptProps> = ({ lines, total, currency }) => {
  const labels = useLabels();

  return (
    <Group>
      <Card style={styles.lines}>
        <AmountLines lines={lines} currency={currency} />
      </Card>
      <Card>
        <AmountRow strong label={labels.total} amount={total} currency={currency} />
      </Card>
    </Group>
  );
};

const styles = StyleSheet.create({
  lines: { gap: 14, paddingVertical: 20 },
});

export { Receipt, type ReceiptProps };
