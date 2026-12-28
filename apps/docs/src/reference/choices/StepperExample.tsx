import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Stepper, Text } from '@everykit/ui';

const StepperExample: FC = () => {
  const [servings, setServings] = useState<number>(4);

  return (
    <View style={styles.page}>
      <Stepper label="Servings" value={servings} min={2} max={12} step={2} onChange={setServings} />
      <Text color="muted">
        {`${servings * 90} g rice, ${servings * 60} g peas, ${servings / 2} onions`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { StepperExample };
