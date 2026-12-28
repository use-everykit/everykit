import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { MoodPicker, Text, type Mood } from '@everykit/ui';

const MoodPickerExample: FC = () => {
  const [mood, setMood] = useState<Mood | undefined>(4);

  return (
    <View style={styles.page}>
      <Text variant="heading">How did you sleep?</Text>
      <MoodPicker label="How did you sleep?" value={mood} onChange={setMood} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { MoodPickerExample };
