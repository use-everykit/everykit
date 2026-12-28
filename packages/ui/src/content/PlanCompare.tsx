import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, gapForRing, radioKeys, tabStop, Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface ComparedPlan<Value extends string> {
  readonly value: Value;
  readonly name: string;
  readonly price: string;
}

interface PlanFeature<Value extends string> {
  readonly label: string;
  /** Text, or whether the plan has it. */
  readonly plans: Readonly<Record<Value, string | boolean>>;
}

interface PlanCompareProps<Value extends string> {
  readonly label: string;
  /** Two or three fit beside each other on a phone. */
  readonly plans: readonly ComparedPlan<Value>[];
  readonly features: readonly PlanFeature<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

interface CellProps {
  readonly plan: string;
  readonly content: string | boolean;
  readonly chosen: boolean;
  readonly last: boolean;
}

const Cell: FC<CellProps> = ({ plan, content, chosen, last }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const color = chosen ? 'onTint' : 'ink';
  const words = content === true ? labels.yes : content === false ? labels.no : content;

  return (
    <View
      accessible
      role="img"
      aria-label={`${plan}: ${words}`}
      style={[
        styles.cell,
        { borderColor: colors.line },
        chosen && { backgroundColor: colors.tint },
        chosen &&
          last && {
            borderBottomStartRadius: corners.outer,
            borderBottomEndRadius: corners.outer,
          },
      ]}
    >
      {typeof content === 'string' ? (
        <Text
          variant="label"
          weight={chosen ? 'semibold' : 'regular'}
          color={color}
          style={styles.centered}
        >
          {content}
        </Text>
      ) : (
        <Icon name={content ? 'check' : 'x'} size={19} color={color} />
      )}
    </View>
  );
};

const MemoCell = memo(Cell);

const PlanCompare = <Value extends string>({
  label,
  plans,
  features,
  value,
  onChange,
}: PlanCompareProps<Value>): ReactElement => {
  const { colors, corners } = useTheme();
  const stop = tabStop(plans, value);
  const top = { borderTopStartRadius: corners.outer, borderTopEndRadius: corners.outer };

  return (
    <View>
      <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.row}>
        {plans.map((plan) => {
          const chosen = plan.value === value;
          const color = chosen ? 'onPrimary' : 'ink';
          return (
            <Choice
              key={plan.value}
              role="radio"
              label={`${plan.name}, ${plan.price}`}
              checked={chosen}
              isTabStop={plan.value === stop}
              onPress={() => onChange(plan.value)}
              style={[styles.plan, top, chosen && { backgroundColor: colors.primary }]}
            >
              <Text weight="semibold" color={color} style={styles.centered}>
                {plan.name}
              </Text>
              <Text variant="heading" color={color} role="presentation" style={styles.centered}>
                {plan.price}
              </Text>
            </Choice>
          );
        })}
      </View>
      {features.map((feature, index) => (
        <View key={feature.label}>
          <Text variant="small" color="muted" style={styles.feature}>
            {feature.label}
          </Text>
          <View style={styles.row}>
            {plans.map((plan) => (
              <MemoCell
                key={plan.value}
                plan={plan.name}
                content={feature.plans[plan.value]}
                chosen={plan.value === value}
                last={index === features.length - 1}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: gapForRing(0) },
  plan: { flex: 1, gap: 2, paddingHorizontal: 6, paddingVertical: 14 },
  feature: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 2 },
  cell: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  centered: { textAlign: 'center' },
});

export { PlanCompare, type ComparedPlan, type PlanCompareProps, type PlanFeature };
