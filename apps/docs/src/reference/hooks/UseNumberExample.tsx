import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, EverykitProvider, Stats, Switch, useNumber } from '@everykit/ui';

const GOAL: number = 12000;

interface StepCountProps {
  readonly steps: number;
}

const StepCount: FC<StepCountProps> = ({ steps }) => {
  const number = useNumber();
  const percent = useNumber({ style: 'percent' });

  return (
    <Stats
      items={[
        { value: number(steps), label: 'steps' },
        { value: percent(steps / GOAL), label: 'of your goal' },
      ]}
    />
  );
};

const UseNumberExample: FC = () => {
  const [steps, setSteps] = useState<number>(8430);
  const [isArabic, setIsArabic] = useState<boolean>(false);

  return (
    <View style={styles.example}>
      <EverykitProvider numerals={isArabic ? 'arab' : 'latn'}>
        <StepCount steps={steps} />
      </EverykitProvider>
      <Switch value={isArabic} onChange={setIsArabic}>
        Arabic digits
      </Switch>
      <Button icon="footprints" variant="secondary" onPress={() => setSteps(steps + 500)}>
        Walk 500 steps
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { UseNumberExample };
