import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Button, Card, EverykitProvider, Text, useLabels } from '@everykit/ui';

interface ReminderProps {
  readonly text: string;
  readonly onClose: () => void;
}

const Reminder: FC<ReminderProps> = ({ text, onClose }) => {
  const labels = useLabels();

  return (
    <Card style={styles.reminder}>
      <Text style={styles.text}>{text}</Text>
      <Button size="small" variant="secondary" onPress={onClose}>
        {labels.close}
      </Button>
    </Card>
  );
};

const UseLabelsExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  return (
    <EverykitProvider locale="de" labels={{ close: 'Schließen' }}>
      {isOpen ? (
        <Reminder text="Morgen wird das Altpapier abgeholt." onClose={() => setIsOpen(false)} />
      ) : (
        <Button variant="secondary" onPress={() => setIsOpen(true)}>
          Erinnerung zeigen
        </Button>
      )}
    </EverykitProvider>
  );
};

const styles = StyleSheet.create({
  reminder: { flexDirection: 'row', alignItems: 'center' },
  text: { flex: 1 },
});

export { UseLabelsExample };
