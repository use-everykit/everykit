import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Group, Steps } from '@everykit/ui';

const STEPS: readonly string[] = ['address', 'delivery', 'payment', 'overview'];

const StepsExample: FC = () => {
  const [step, setStep] = useState<number>(2);

  return (
    <View style={styles.page}>
      <Steps count={STEPS.length} current={step} label={STEPS[step - 1] ?? ''} />
      <Group direction="row" equal>
        <Button variant="secondary" disabled={step === 1} onPress={() => setStep(step - 1)}>
          Back
        </Button>
        <Button disabled={step === STEPS.length} onPress={() => setStep(step + 1)}>
          Continue
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 20 },
});

export { StepsExample };
