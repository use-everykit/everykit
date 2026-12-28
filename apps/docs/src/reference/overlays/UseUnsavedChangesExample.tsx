import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Group, TextField, useUnsavedChanges } from '@everykit/ui';

const UseUnsavedChangesExample: FC = () => {
  const [saved, setSaved] = useState<string>('Water the ferns on Sunday');
  const [note, setNote] = useState<string>(saved);
  const canLeave = useUnsavedChanges(note !== saved, {
    message: 'What you changed in this note would be lost.',
  });

  const goBack = async (): Promise<void> => {
    if (await canLeave()) setNote(saved);
  };

  return (
    <View style={styles.page}>
      <TextField label="Note" value={note} onChange={setNote} />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => void goBack()}>
          Back
        </Button>
        <Button disabled={note === saved} onPress={() => setSaved(note)}>
          Save
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
});

export { UseUnsavedChangesExample };
