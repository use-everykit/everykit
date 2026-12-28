import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Button, CropField, useTheme, WHOLE_PHOTO, type Crop } from '@everykit/ui';

const PHOTO = { width: 4000, height: 3000 };

const Photo: FC = () => {
  const { colors } = useTheme();

  return (
    <Svg width="100%" height="100%" viewBox="0 0 400 300">
      <Rect width={400} height={300} fill={colors.tint} />
      <Path d="M0 240 130 90l90 110 60-60 120 120v40H0z" fill={colors.primary} />
    </Svg>
  );
};

const CropFieldExample: FC = () => {
  const [crop, setCrop] = useState<Crop>({ x: 0.6, y: 0.4, zoom: 1.5 });

  return (
    <View style={styles.crop}>
      <CropField
        label="Album cover"
        picture={<Photo />}
        size={PHOTO}
        value={crop}
        onChange={setCrop}
      />
      <Button variant="secondary" onPress={() => setCrop(WHOLE_PHOTO)}>
        Start over
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  crop: { gap: 12 },
});

export { CropFieldExample };
