import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Button, CropField, Group, useTheme, WHOLE_PHOTO, type Crop } from '@everykit/ui';

const WholePhotoExample: FC = () => {
  const { colors } = useTheme();
  const [crop, setCrop] = useState<Crop>(WHOLE_PHOTO);

  return (
    <View style={styles.example}>
      <CropField
        label="Profile picture"
        picture={
          <Svg width="100%" height="100%" viewBox="0 0 300 300">
            <Rect width={300} height={300} fill={colors.accent} />
            <Circle cx={150} cy={125} r={55} fill={colors.primary} />
            <Path d="M50 300a100 90 0 0 1 200 0z" fill={colors.primary} />
          </Svg>
        }
        size={{ width: 1200, height: 1200 }}
        value={crop}
        onChange={setCrop}
      />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => setCrop({ x: 0.5, y: 0.42, zoom: 2 })}>
          Only the face
        </Button>
        <Button variant="secondary" onPress={() => setCrop(WHOLE_PHOTO)}>
          Whole photo
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { WholePhotoExample };
