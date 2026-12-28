import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton, type IconAction } from '../actions';
import { Group, Text, useMoney, useRoom } from '../base';
import { useLabels, useTheme } from '../theme';
import { type AmountLine } from './AmountLines';
import { Card } from './Card';

interface BalanceHeaderProps {
  readonly title: string;
  readonly amount: number;
  /** A code such as EUR. */
  readonly currency: string;
  readonly hidden: boolean;
  readonly onHiddenChange: (hidden: boolean) => void;
  readonly actions?: readonly IconAction[];
  /** Money that is set apart. */
  readonly pockets?: readonly AmountLine[];
}

const ROOM_FOR_DISPLAY: number = 250;

const BalanceHeader: FC<BalanceHeaderProps> = ({
  title,
  amount,
  currency,
  hidden,
  onHiddenChange,
  actions = [],
  pockets = [],
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const money = useMoney(currency);
  const { room, onLayout } = useRoom();

  return (
    <Group onLayout={onLayout}>
      <Card style={[styles.balance, { backgroundColor: colors.primary }]}>
        <View style={styles.header}>
          <Text color="onPrimary" style={styles.title}>
            {title}
          </Text>
          <IconButton
            icon={hidden ? 'eye-off' : 'eye'}
            label={hidden ? labels.showAmounts : labels.hideAmounts}
            size="small"
            variant="primary"
            onPress={() => onHiddenChange(!hidden)}
            style={[styles.eye, { outlineColor: colors.onPrimary }]}
          />
        </View>
        <Text variant={room < ROOM_FOR_DISPLAY ? 'title' : 'display'} color="onPrimary" role="none">
          {hidden ? labels.hiddenAmount : money(amount)}
        </Text>
      </Card>
      {actions.length > 0 && (
        <Group direction="row" equal>
          {actions.map(({ label, ...action }) => (
            <Button key={label} {...action} variant="secondary" style={styles.action}>
              {label}
            </Button>
          ))}
        </Group>
      )}
      {pockets.length > 0 && (
        <Group direction="row" equal>
          {pockets.map((pocket) => (
            <Card key={pocket.label} style={styles.pocket}>
              <Text variant="small" color="muted">
                {pocket.label}
              </Text>
              <Text weight="semibold">
                {hidden ? labels.hiddenAmount : money(pocket.amount, { short: true })}
              </Text>
            </Card>
          ))}
        </Group>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  balance: { gap: 2, paddingHorizontal: 16, paddingVertical: 14 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  title: { flex: 1 },
  eye: { marginEnd: -8 },
  action: { paddingHorizontal: 12 },
  pocket: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
});

export { BalanceHeader, type BalanceHeaderProps };
