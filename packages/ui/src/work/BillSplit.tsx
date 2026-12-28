import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Choice,
  gapForRing,
  Group,
  moneyParts,
  PanelRow,
  Text,
  toggled,
  useMoney,
  useRoomForWords,
} from '../base';
import { Card } from '../content';
import { useLabels, useLocale, useTheme } from '../theme';
import { splitBill, type BillDish, type WhoHadWhat } from './splitBill';

interface Diner {
  readonly id: string;
  readonly name: string;
}

interface BillSplitProps {
  readonly people: readonly Diner[];
  readonly dishes: readonly BillDish[];
  /** A code such as EUR. */
  readonly currency: string;
  readonly value: WhoHadWhat;
  readonly onChange: (value: WhoHadWhat) => void;
}

interface DinerButtonProps {
  readonly name: string;
  readonly checked: boolean;
  readonly onPress: () => void;
}

const DinerButton: FC<DinerButtonProps> = ({ name, checked, onPress }) => {
  const { colors } = useTheme();

  return (
    <Choice
      role="checkbox"
      label={name}
      checked={checked}
      onPress={onPress}
      style={[
        styles.diner,
        checked
          ? { backgroundColor: colors.primary, borderColor: colors.primary }
          : { borderColor: colors.line },
      ]}
    >
      <Text variant="label" color={checked ? 'onPrimary' : 'muted'} maxFontSizeMultiplier={1.3}>
        {Array.from(name).slice(0, 2).join('')}
      </Text>
    </Choice>
  );
};

const BillSplit: FC<BillSplitProps> = ({ people, dishes, currency, value, onChange }) => {
  const words = useRoomForWords(130);
  const { colors } = useTheme();
  const labels = useLabels();
  const money = useMoney(currency);
  const { places } = moneyParts(currency, useLocale());
  const { owed, unclaimed } = splitBill(
    dishes,
    value,
    people.map(({ id }) => id),
    places,
  );
  const sums = [
    ...people.map(({ id, name }, index) => ({ id, name, amount: owed[index] ?? 0 })),
    ...(unclaimed === 0 ? [] : [{ id: 'nobody', name: labels.nobodyYet, amount: unclaimed }]),
  ];

  return (
    <Group>
      {dishes.map(({ id: dish, name, price }) => {
        const eaters = value[dish] ?? [];
        return (
          <PanelRow key={dish} style={styles.dish}>
            <View style={words}>
              <Text>{name}</Text>
              <Text variant="small" color="muted">
                {money(price, { short: true })}
              </Text>
            </View>
            <View role="group" aria-label={labels.whoHad(name)} style={styles.diners}>
              {people.map((person) => (
                <DinerButton
                  key={person.id}
                  name={person.name}
                  checked={eaters.includes(person.id)}
                  onPress={() => onChange({ ...value, [dish]: toggled(eaters, person.id) })}
                />
              ))}
            </View>
          </PanelRow>
        );
      })}
      <Card role="status" style={[styles.owed, { backgroundColor: colors.tint }]}>
        <View style={styles.sums}>
          {sums.map(({ id, name, amount }) => (
            <View key={id}>
              <Text color="onTint">{name}</Text>
              <Text variant="heading" role="none" color="onTint">
                {money(amount)}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    </Group>
  );
};

const styles = StyleSheet.create({
  dish: { flexWrap: 'wrap', paddingStart: 16, paddingEnd: 10, paddingVertical: 10 },
  diners: { flexShrink: 1, flexDirection: 'row', flexWrap: 'wrap', gap: gapForRing(4) },
  diner: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 22,
  },
  owed: { paddingHorizontal: 16, paddingVertical: 14 },
  sums: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20, rowGap: 6 },
});

export { BillSplit, type BillSplitProps, type Diner };
