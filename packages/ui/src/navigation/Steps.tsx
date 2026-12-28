import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle } from '../base';
import { useLabels, useTheme } from '../theme';

interface StepsProps {
  readonly count: number;
  /** Counts from one. */
  readonly current: number;
  /** The name of the current step, such as "delivery". */
  readonly label: string;
}

const Step: FC<{ readonly isReached: boolean }> = ({ isReached }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle(5);

  return (
    <View
      style={[styles.step, place, { backgroundColor: isReached ? colors.primary : colors.tint }]}
    />
  );
};

const Steps: FC<StepsProps> = ({ count, current, label }) => {
  const labels = useLabels();
  const text = labels.joined([labels.step(current, count), label]);

  return (
    <View style={styles.steps}>
      <Group
        direction="row"
        equal
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={count}
        aria-valuenow={current}
        aria-valuetext={text}
      >
        {Array.from({ length: count }, (_, index) => (
          <Step key={index} isReached={index < current} />
        ))}
      </Group>
      <Text variant="small" color="muted">
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  steps: { gap: 10 },
  step: { height: 9 },
});

export { Steps, type StepsProps };
