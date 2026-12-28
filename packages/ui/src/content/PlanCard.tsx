import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, useMoney } from '../base';
import { Icon } from '../icons';
import { useTheme } from '../theme';
import { Card } from './Card';

interface PlanCardProps {
  readonly name: string;
  readonly price: number;
  /** A code such as EUR. */
  readonly currency: string;
  /** Such as "a month". */
  readonly period: string;
  readonly includes: readonly string[];
  /** What the button says. */
  readonly action: string;
  readonly onChoose: () => void;
  readonly disabled?: boolean;
}

const PlanCard: FC<PlanCardProps> = ({
  name,
  price,
  currency,
  period,
  includes,
  action,
  onChoose,
  disabled = false,
}) => {
  const { colors } = useTheme();
  const money = useMoney(currency);

  return (
    <Group>
      <Card style={{ backgroundColor: colors.primary }}>
        <Text variant="heading" color="onPrimary">
          {name}
        </Text>
        <Text color="onPrimary">
          <Text variant="display" color="onPrimary" role="presentation">
            {money(price, { short: true })}
          </Text>
          {` ${period}`}
        </Text>
      </Card>
      <Card>
        {includes.map((perk) => (
          <View key={perk} style={styles.perk}>
            <Icon name="check" size={19} />
            <Text style={styles.text}>{perk}</Text>
          </View>
        ))}
      </Card>
      <Button variant="secondary" disabled={disabled} onPress={onChoose}>
        {action}
      </Button>
    </Group>
  );
};

const styles = StyleSheet.create({
  perk: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { flex: 1 },
});

export { PlanCard, type PlanCardProps };
