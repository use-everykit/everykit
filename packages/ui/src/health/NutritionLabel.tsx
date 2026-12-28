import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter, Text, useRoomForWords, type Option } from '../base';
import { Segments } from '../choices';
import { useLabels, useLocale, useTheme } from '../theme';

interface NutritionFact {
  readonly label: string;
  /** In 100 g or 100 ml. */
  readonly amount: number;
  readonly unit: string;
  /** What an adult needs in a day, in the same unit. */
  readonly daily?: number;
  /** For a part of the fact above it, such as sugars below carbohydrate. */
  readonly indented?: boolean;
}

interface NutritionPortion<Value extends string> extends Option<Value> {
  /** In grams or millilitres. */
  readonly size: number;
}

interface NutritionLabelProps<Value extends string> {
  readonly title: string;
  /** The first one stands out, which is usually the energy. */
  readonly facts: readonly NutritionFact[];
  readonly portions: readonly NutritionPortion<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

const LISTED_SIZE: number = 100;
/** Amounts from here on read better without decimals. */
const WHOLE_FROM: number = 100;

const NutritionLabel = <Value extends string>({
  title,
  facts,
  portions,
  value,
  onChange,
}: NutritionLabelProps<Value>): ReactElement => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const portion = portions.find((option) => option.value === value);
  const share = (portion?.size ?? LISTED_SIZE) / LISTED_SIZE;
  const words = useRoomForWords(110);
  const percent = numberFormatter(locale, { style: 'percent' });

  return (
    <View style={styles.all}>
      <Segments label={title} options={portions} value={value} onChange={onChange} />
      <View style={[styles.label, { borderColor: colors.ink, borderRadius: corners.outer }]}>
        <Text variant="title" style={[styles.title, { borderColor: colors.ink }]}>
          {title}
        </Text>
        {facts.map(({ label, amount, unit, daily, indented = false }, index) => {
          const eaten = amount * share;
          const isFirst = index === 0;
          const variant = isFirst ? 'heading' : 'body';
          const weight = isFirst ? 'semibold' : 'regular';
          return (
            <View
              key={label}
              style={[
                styles.fact,
                isFirst ? styles.first : styles.other,
                { borderColor: isFirst ? colors.ink : colors.line },
              ]}
            >
              <Text
                variant={variant}
                role="none"
                weight={weight}
                style={[words, indented && styles.indented]}
              >
                {label}
              </Text>
              <View style={styles.numbers}>
                <Text variant={variant} role="none" weight="semibold">
                  {`${numberFormatter(locale, { maximumFractionDigits: eaten < WHOLE_FROM ? 1 : 0 }).format(eaten)} ${unit}`}
                </Text>
                <Text variant={variant} role="none" weight={weight} style={styles.percent}>
                  {daily !== undefined && percent.format(eaten / daily)}
                </Text>
              </View>
            </View>
          );
        })}
        <Text variant="small" color="muted" style={styles.note}>
          {labels.dailyNeed}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 12 },
  label: { borderWidth: 2, paddingHorizontal: 18, paddingVertical: 16 },
  title: { paddingBottom: 10, borderBottomWidth: 9 },
  fact: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, paddingVertical: 7 },
  first: { borderBottomWidth: 4 },
  other: { borderBottomWidth: 1 },
  indented: { paddingStart: 18 },
  numbers: { flexDirection: 'row', columnGap: 10, marginStart: 'auto' },
  percent: { minWidth: 52, textAlign: 'end' },
  note: { paddingTop: 9 },
});

export { NutritionLabel, type NutritionFact, type NutritionLabelProps, type NutritionPortion };
