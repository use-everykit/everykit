import { useState, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { ScrollView, Slider, Text, TextField } from '@everykit/ui';

const ScrollViewExample: FC = () => {
  const [distance, setDistance] = useState<number>(12);
  const [climb, setClimb] = useState<number>(350);
  const [route, setRoute] = useState<string>('Lake loop');
  const [remark, setRemark] = useState<string>('');

  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      style={styles.page}
      contentContainerStyle={styles.content}
    >
      <Text variant="title">Log a hike</Text>
      <TextField label="Route" value={route} onChange={setRoute} />
      <Slider label="Distance in km" value={distance} min={1} max={40} onChange={setDistance} />
      <Slider label="Climb in m" value={climb} min={0} max={2000} step={50} onChange={setClimb} />
      <TextField label="Remarks" value={remark} onChange={setRemark} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  page: { height: 340 },
  content: { gap: 18, paddingBottom: 24 },
});

export { ScrollViewExample };
