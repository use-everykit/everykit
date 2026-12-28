import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Button, Card, Group, IconButton, Text, Tour, type TourStep } from '@everykit/ui';

const TourExample: FC = () => {
  const balance = useRef<HostInstance>(null);
  const scan = useRef<HostInstance>(null);
  const [step, setStep] = useState<number>();
  const [rides, setRides] = useState<number>(7);

  const steps: readonly TourStep[] = [
    { target: balance, title: 'Your rides', text: 'Each trip on the bus takes one off.' },
    { target: scan, title: 'Scan to board', text: 'Hold this code to the reader at the door.' },
  ];

  return (
    <View style={styles.page}>
      <Group direction="row">
        <View ref={balance} style={styles.balance}>
          <Card>
            <Text variant="title">{`${rides} rides left`}</Text>
            <Text color="muted">Valid until June 30</Text>
          </Card>
        </View>
        <View ref={scan} style={styles.scan}>
          <IconButton
            icon="qr"
            label="Use a ride"
            variant="primary"
            disabled={rides === 0}
            onPress={() => setRides(rides - 1)}
            style={styles.code}
          />
        </View>
      </Group>
      <Button variant="secondary" onPress={() => setStep(0)}>
        Show me around
      </Button>
      <Tour steps={steps} step={step} onStepChange={setStep} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
  balance: { flex: 1 },
  scan: { width: 96 },
  code: { flex: 1 },
});

export { TourExample };
