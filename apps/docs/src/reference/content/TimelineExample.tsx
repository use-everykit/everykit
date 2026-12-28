import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Timeline, type TimelineStep } from '@everykit/ui';

const STEPS: readonly TimelineStep[] = [
  { id: 'ordered', title: 'Ordered', time: 'Mon 9:12' },
  { id: 'packed', title: 'Packed', detail: 'In the Ghent warehouse', time: 'Mon 16:40' },
  { id: 'moving', title: 'Out for delivery', detail: 'Arrives before 14:00', time: 'Today' },
  { id: 'delivered', title: 'Delivered' },
];

const TimelineExample: FC = () => {
  const [step, setStep] = useState<number>(2);
  const isDelivered = step === STEPS.length - 1;

  return (
    <View style={styles.order}>
      <Timeline steps={STEPS} current={STEPS[step]?.id ?? 'ordered'} />
      <Button variant="secondary" onPress={() => setStep(isDelivered ? 0 : step + 1)}>
        {isDelivered ? 'Start over' : 'Next step'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  order: { gap: 16 },
});

export { TimelineExample };
