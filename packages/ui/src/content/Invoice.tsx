import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { formatDay, Group, Text, type Tone } from '../base';
import { type IconName } from '../icons';
import { useLabels, useLocale } from '../theme';
import { AmountLines, AmountRow, type AmountLine } from './AmountLines';
import { Card } from './Card';
import { Tag } from './Tag';

interface InvoiceProps {
  readonly number: string;
  /** Who it is from and who it is for. */
  readonly detail: string;
  readonly status: { readonly label: string; readonly tone: Tone; readonly icon?: IconName };
  /** Taxes are lines too. */
  readonly lines: readonly AmountLine[];
  readonly total: number;
  /** A code such as EUR. */
  readonly currency: string;
  /** An ISO day. */
  readonly due: string;
  readonly onDownload: () => void;
  /** Leave it out once the invoice is paid. */
  readonly onPay?: (() => void) | undefined;
}

const Invoice: FC<InvoiceProps> = ({
  number,
  detail,
  status: { label, ...tag },
  lines,
  total,
  currency,
  due,
  onDownload,
  onPay,
}) => {
  const labels = useLabels();
  const locale = useLocale();

  return (
    <Group>
      <Card style={styles.part}>
        <View style={styles.header}>
          <Text variant="heading" style={styles.title}>
            {labels.invoice(number)}
          </Text>
          <Tag {...tag}>{label}</Tag>
        </View>
        <Text>{detail}</Text>
      </Card>
      <Card style={[styles.part, styles.lines]}>
        <AmountLines lines={lines} currency={currency} />
      </Card>
      <Card style={styles.part}>
        <AmountRow
          strong
          label={onPay === undefined ? labels.total : labels.toPay}
          amount={total}
          currency={currency}
        />
        {onPay !== undefined && (
          <Text variant="small" color="muted">
            {labels.dueBy(formatDay(due, locale))}
          </Text>
        )}
      </Card>
      <Group direction="row">
        <Button
          variant="secondary"
          icon="download"
          onPress={onDownload}
          style={onPay === undefined && styles.wide}
        >
          {labels.download}
        </Button>
        {onPay !== undefined && (
          <Button onPress={onPay} style={styles.wide}>
            {labels.payNow}
          </Button>
        )}
      </Group>
    </Group>
  );
};

const styles = StyleSheet.create({
  part: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  title: { flexGrow: 1 },
  lines: { gap: 14, paddingVertical: 20 },
  wide: { flex: 1 },
});

export { Invoice, type InvoiceProps };
