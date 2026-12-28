import { useState, type FC } from 'react';
import { PixelRatio, StyleSheet, View } from 'react-native';

import { Button, closestTextSize, TextSizePicker } from '@everykit/ui';

const ClosestTextSizeExample: FC = () => {
  const [scale, setScale] = useState<number>(1.7);

  return (
    <View style={styles.example}>
      <TextSizePicker
        value={scale}
        sample="Water the tomatoes before nine, then close the greenhouse."
        onChange={setScale}
      />
      <Button
        variant="secondary"
        onPress={() => setScale(closestTextSize(PixelRatio.getFontScale()))}
      >
        Use the size of the phone
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { ClosestTextSizeExample };
