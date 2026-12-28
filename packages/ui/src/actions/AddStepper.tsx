import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { useLabels } from '../theme';
import { Button } from './Button';
import { Counter } from './Counter';

interface AddStepperProps {
  /** What is added, such as "Rye loaf". */
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly max?: number;
}

/** A button that adds the first one, then turns into a counter. */
const AddStepper: FC<AddStepperProps> = ({ label, value, onChange, max = Infinity }) => {
  const labels = useLabels();

  if (value === 0) {
    return (
      <Button
        variant="secondary"
        size="small"
        aria-label={labels.addItem(label)}
        onPress={() => onChange(1)}
        style={styles.add}
      >
        {labels.add}
      </Button>
    );
  }

  return <Counter label={label} value={value} onChange={onChange} max={max} variant="primary" />;
};

const styles = StyleSheet.create({
  add: { minHeight: 44, paddingHorizontal: 22 },
});

export { AddStepper, type AddStepperProps };
