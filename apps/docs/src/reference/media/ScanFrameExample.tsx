import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { ScanFrame, Text, useTheme, useToast } from '@everykit/ui';

interface CameraProps {
  readonly isLit: boolean;
}

/** Stands in for the view of a camera package. */
const Camera: FC<CameraProps> = ({ isLit }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.camera, { opacity: isLit ? 1 : 0.6 }]}>
      <Text variant="heading" style={[styles.sticker, { backgroundColor: colors.canvas }]}>
        5 901234 123457
      </Text>
    </View>
  );
};

const ScanFrameExample: FC = () => {
  const showToast = useToast();
  const [hasLight, setHasLight] = useState<boolean>(false);

  return (
    <ScanFrame
      camera={<Camera isLit={hasLight} />}
      hint="Hold the barcode between the corners"
      torch={hasLight}
      onTorchChange={setHasLight}
      onPickPhoto={() => showToast('Opens your photos')}
    />
  );
};

const styles = StyleSheet.create({
  camera: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sticker: { padding: 14 },
});

export { ScanFrameExample };
