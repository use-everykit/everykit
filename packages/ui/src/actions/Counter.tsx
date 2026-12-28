import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group, Text } from '../base';
import { useLabels } from '../theme';
import { IconButton } from './IconButton';

interface CounterProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly variant?: 'primary' | 'secondary';
}

const Counter: FC<CounterProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  variant = 'secondary',
}) => {
  const labels = useLabels();

  return (
    <Group direction="row" role="group" aria-label={label}>
      <IconButton
        icon="minus"
        label={`${label}: ${labels.decrease}`}
        variant={variant}
        size="small"
        disabled={value <= min}
        onPress={() => onChange(Math.max(min, value - step))}
        style={styles.button}
      />
      <Text weight="semibold" aria-live="polite" style={styles.value}>
        {value}
      </Text>
      <IconButton
        icon="plus"
        label={`${label}: ${labels.increase}`}
        variant={variant}
        size="small"
        disabled={value >= max}
        onPress={() => onChange(Math.min(max, value + step))}
        style={styles.button}
      />
    </Group>
  );
};

const styles = StyleSheet.create({
  button: { minWidth: 48, minHeight: 44 },
  value: { minWidth: 44, alignSelf: 'center', textAlign: 'center' },
});

export { Counter, type CounterProps };
