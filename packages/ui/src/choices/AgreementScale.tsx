import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, radioKeys, Text, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

type Agreement = 1 | 2 | 3 | 4 | 5;

interface AgreementScaleProps {
  /** The statement to agree or disagree with. */
  readonly label: string;
  /** From 1 for not at all to 5 for completely. */
  readonly value: Agreement | undefined;
  readonly onChange: (value: Agreement) => void;
}

interface Answer {
  readonly value: Agreement;
  readonly size: number;
}

interface CircleProps extends Answer {
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (value: Agreement) => void;
}

const ANSWERS: readonly Answer[] = [
  { value: 1, size: 46 },
  { value: 2, size: 36 },
  { value: 3, size: 26 },
  { value: 4, size: 36 },
  { value: 5, size: 46 },
];

const Circle: FC<CircleProps> = ({ value, size, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <Choice
      role="radio"
      label={labels.agreement[value - 1] ?? ''}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(value)}
      style={styles.answer}
    >
      <View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
          checked
            ? { backgroundColor: colors.primary }
            : { borderWidth: 3, borderColor: colors.line },
        ]}
      >
        {checked && <Icon name="check" size={16} color="onPrimary" />}
      </View>
    </Choice>
  );
};

const MemoCircle = memo(Circle);

const AgreementScale: FC<AgreementScaleProps> = ({ label, value, onChange }) => {
  const labels = useLabels();
  const pick = useStableHandler(onChange);

  return (
    <View style={styles.scale}>
      <Text weight="semibold">{label}</Text>
      <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.answers}>
        {ANSWERS.map((answer) => (
          <MemoCircle
            {...answer}
            key={answer.value}
            checked={answer.value === value}
            isTabStop={answer.value === (value ?? 1)}
            onPick={pick}
          />
        ))}
      </View>
      {value === undefined ? (
        <View style={styles.ends}>
          <Text variant="small" color="muted">
            {labels.agreement[0]}
          </Text>
          <Text variant="small" color="muted">
            {labels.agreement[4]}
          </Text>
        </View>
      ) : (
        <Text variant="small" color="muted" role="status">
          {labels.agreement[value - 1]}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  scale: { gap: 6 },
  answers: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: -6 },
  answer: {
    flexShrink: 1,
    width: 58,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: { alignItems: 'center', justifyContent: 'center' },
  ends: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 16,
  },
});

export { AgreementScale, type Agreement, type AgreementScaleProps };
