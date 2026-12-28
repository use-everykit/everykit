import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, FirstFocus, RadioGroup, type RadioOption } from '@everykit/ui';

type Quality = 'auto' | 'high' | 'low';

const QUALITIES: readonly RadioOption<Quality>[] = [
  { value: 'auto', label: 'Automatic' },
  { value: 'high', label: 'High', detail: 'About 3 GB an hour' },
  { value: 'low', label: 'Low', detail: 'About 700 MB an hour' },
];

const FirstFocusExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [quality, setQuality] = useState<Quality>('high');

  return (
    <View style={styles.player}>
      <Button icon="sliders" variant="secondary" onPress={() => setIsOpen(!isOpen)}>
        Picture quality
      </Button>
      {isOpen && (
        <FirstFocus>
          <RadioGroup
            label="Picture quality"
            options={QUALITIES}
            value={quality}
            onChange={setQuality}
          />
        </FirstFocus>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  player: { gap: 12 },
});

export { FirstFocusExample };
