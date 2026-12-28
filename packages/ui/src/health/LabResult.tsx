import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter, Text } from '../base';
import { ScaleBar } from '../charts';
import { useLabels, useLocale } from '../theme';

interface LabResultProps {
  /** What was measured, such as "Ferritin". */
  readonly name: string;
  readonly value: number;
  readonly unit: string;
  /** The lowest and the highest value that is still usual. */
  readonly range: readonly [low: number, high: number];
  /** Where the bar starts and ends. */
  readonly scale: readonly [min: number, max: number];
  /** What it means, or what happens next. */
  readonly note?: string;
}

const LabResult: FC<LabResultProps> = ({ name, value, unit, range, scale, note }) => {
  const labels = useLabels();
  const locale = useLocale();
  const [low, high] = range;
  const [min, max] = scale;

  return (
    <View style={styles.result}>
      <View>
        <Text weight="semibold">{name}</Text>
        <ScaleBar
          label={name}
          value={value}
          min={min}
          format={(amount) => `${numberFormatter(locale).format(amount)} ${unit}`}
          bands={[
            { label: labels.belowRange, until: low, tone: 'warn', icon: 'arrow-down' },
            { label: labels.inRange, until: high, includesEnd: true, tone: 'good', icon: 'check' },
            { label: labels.aboveRange, until: max, tone: 'warn', icon: 'arrow-up' },
          ]}
        />
      </View>
      {note !== undefined && (
        <Text variant="small" color="muted">
          {note}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  result: { gap: 8 },
});

export { LabResult, type LabResultProps };
