import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { cropArea, CropField, Facts, useTheme, type Crop } from '@everykit/ui';

const PHOTO = { width: 4000, height: 3000 } as const;

const CropAreaExample: FC = () => {
  const { colors } = useTheme();
  const [crop, setCrop] = useState<Crop>({ x: 0.35, y: 0.5, zoom: 1.6 });
  const { left, top, width, height } = cropArea(crop, PHOTO, 16 / 9);

  return (
    <View style={styles.example}>
      <CropField
        label="Banner of the shop"
        picture={
          <Svg width="100%" height="100%" viewBox="0 0 400 300">
            <Rect width={400} height={300} fill={colors.tint} />
            <Rect x={70} y={90} width={150} height={150} fill={colors.primary} />
            <Path d="M50 90h190l-20-45H70z" fill={colors.accent} />
            <Circle cx={320} cy={70} r={26} fill={colors.accent} />
          </Svg>
        }
        size={PHOTO}
        shape={16 / 9}
        value={crop}
        onChange={setCrop}
      />
      <Facts
        items={[
          { term: 'Left and top', detail: `${left} and ${top}` },
          { term: 'Right and bottom', detail: `${left + width} and ${top + height}` },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { CropAreaExample };
