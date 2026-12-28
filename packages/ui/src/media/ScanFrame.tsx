import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { ALONE, Choice, Group, Notice, PlaceContext, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface ScanFrameProps {
  /** The view of the camera. Fills the box it is in. Reading the code is up to the app. */
  readonly camera: ReactNode;
  /** What to do, such as "Hold the barcode between the corners". */
  readonly hint: string;
  readonly torch?: boolean;
  /** Leave it out on devices without a torch. */
  readonly onTorchChange?: (isOn: boolean) => void;
  /** Reads the code from a photo in place of the camera. */
  readonly onPickPhoto?: () => void;
}

interface TorchButtonProps {
  readonly value: boolean;
  readonly onChange: (isOn: boolean) => void;
}

const TorchButton: FC<TorchButtonProps> = ({ value, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <Choice
      role="switch"
      label={labels.torch}
      checked={value}
      onPress={() => onChange(!value)}
      style={[
        styles.tool,
        styles.torch,
        place,
        { backgroundColor: value ? colors.accent : colors.canvas },
      ]}
    >
      <Icon name="bolt" color={value ? 'onAccent' : 'ink'} />
    </Choice>
  );
};

const Corners: FC = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.corners}>
      <View style={[styles.corner, styles.topStart, { borderColor: colors.accent }]} />
      <View style={[styles.corner, styles.topEnd, { borderColor: colors.accent }]} />
      <View style={[styles.corner, styles.bottomStart, { borderColor: colors.accent }]} />
      <View style={[styles.corner, styles.bottomEnd, { borderColor: colors.accent }]} />
    </View>
  );
};

const Viewfinder: FC<Omit<ScanFrameProps, 'hint'>> = ({
  camera,
  torch = false,
  onTorchChange,
  onPickPhoto,
}) => {
  const { colors, scheme } = useTheme();
  // Dark in both schemes, as this is what people see until the camera has started.
  const backgroundColor = scheme === 'dark' ? colors.surface : colors.ink;
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View style={[styles.camera, place, { backgroundColor }]}>
      <View style={StyleSheet.absoluteFill}>{camera}</View>
      <Corners />
      <PlaceContext value={ALONE}>
        <Group style={styles.tools}>
          {onTorchChange !== undefined && <TorchButton value={torch} onChange={onTorchChange} />}
          {onPickPhoto !== undefined && (
            <IconButton
              icon="image"
              label={labels.choosePhoto}
              variant="plain"
              onPress={onPickPhoto}
              style={[styles.tool, { backgroundColor: colors.canvas }]}
            />
          )}
        </Group>
      </PlaceContext>
    </View>
  );
};

const ScanFrame: FC<ScanFrameProps> = ({ hint, ...viewfinderProps }) => {
  return (
    <Group>
      <Viewfinder {...viewfinderProps} />
      <Notice icon="scan">{hint}</Notice>
    </Group>
  );
};

const CORNER = { width: 5, radius: 20 } as const;

const styles = StyleSheet.create({
  camera: { height: 250, justifyContent: 'center', overflow: 'hidden' },
  corners: {
    position: 'absolute',
    top: 38,
    bottom: 38,
    start: 62,
    end: 62,
    pointerEvents: 'none',
  },
  corner: { position: 'absolute', width: 44, height: 38 },
  topStart: {
    top: 0,
    start: 0,
    borderTopWidth: CORNER.width,
    borderStartWidth: CORNER.width,
    borderTopStartRadius: CORNER.radius,
  },
  topEnd: {
    top: 0,
    end: 0,
    borderTopWidth: CORNER.width,
    borderEndWidth: CORNER.width,
    borderTopEndRadius: CORNER.radius,
  },
  bottomStart: {
    bottom: 0,
    start: 0,
    borderBottomWidth: CORNER.width,
    borderStartWidth: CORNER.width,
    borderBottomStartRadius: CORNER.radius,
  },
  bottomEnd: {
    bottom: 0,
    end: 0,
    borderBottomWidth: CORNER.width,
    borderEndWidth: CORNER.width,
    borderBottomEndRadius: CORNER.radius,
  },
  tools: { position: 'absolute', end: 8 },
  tool: { minWidth: 46, minHeight: 46 },
  torch: { alignItems: 'center', justifyContent: 'center' },
});

export { ScanFrame, type ScanFrameProps };
