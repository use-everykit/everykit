import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Group,
  LeftToRight,
  numberFormatter,
  PanelRow,
  Text,
  useArrows,
  usePlaceStyle,
} from '../base';
import { Slider } from '../choices';
import { useLabels, useLocale, useTheme } from '../theme';
import { clampCrop, cropArea, fitShape, MAX_ZOOM, type Crop, type Size } from './crop';
import { useCropGesture } from './useCropGesture';

interface CropFieldProps {
  readonly label: string;
  /** Fills the box it is in, which has the shape of the photo. */
  readonly picture: ReactNode;
  /** The size of the photo in pixels. */
  readonly size: Size;
  /** The width of the part that stays, divided by its height. */
  readonly shape?: number;
  readonly value: Crop;
  readonly onChange: (value: Crop) => void;
}

type StageProps = Required<CropFieldProps>;

type Move = readonly [right: number, down: number];

const HEIGHT: number = 290;
const MARGIN: number = 20;
const PERCENT: number = 100;
/** How far one key press moves, as a share of the part. */
const STEP: number = 0.05;
/** Wide enough to darken all of the photo around the frame. */
const SHADE: number = 1000;
const THIRDS = ['33.33%', '66.66%'] as const;

const KEYS: Readonly<Record<string, Move>> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const Frame: FC<Size> = ({ width, height }) => {
  const { colors } = useTheme();

  return (
    <>
      <View
        style={[
          styles.shade,
          { width: width + 2 * SHADE, height: height + 2 * SHADE, borderColor: colors.scrim },
        ]}
      />
      <View style={[styles.frame, { width, height }]}>
        {THIRDS.map((third) => (
          <View key={third} style={[styles.upright, { left: third }]} />
        ))}
        {THIRDS.map((third) => (
          <View key={third} style={[styles.level, { top: third }]} />
        ))}
      </View>
    </>
  );
};

const Stage: FC<StageProps> = ({ label, picture, size, shape, value, onChange }) => {
  const { colors, scheme } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const [width, setWidth] = useState<number>(0);

  const frame = fitShape({ width: width - 2 * MARGIN, height: HEIGHT - 2 * MARGIN }, shape);
  const scale = (frame.width / fitShape(size, shape).width) * value.zoom;
  const shown: Size = { width: size.width * scale, height: size.height * scale };

  const moveTo = (crop: Crop): Crop => {
    const next = clampCrop(crop, size, shape);
    onChange(next);
    return next;
  };
  const gesture = useCropGesture({ crop: value, shown, onMove: moveTo });

  const nudge = ([right, down]: Move): void => {
    moveTo({
      ...value,
      x: value.x + (right * STEP * frame.width) / shown.width,
      y: value.y + (down * STEP * frame.height) / shown.height,
    });
  };

  const act = (name: string): boolean => {
    const move = KEYS[name];
    if (move !== undefined) nudge(move);
    return move !== undefined;
  };
  const { keyProps, ring } = useArrows(act);

  return (
    <LeftToRight
      {...gesture}
      {...keyProps}
      accessible
      role="group"
      aria-label={label}
      tabIndex={0}
      accessibilityActions={[
        { name: 'ArrowLeft', label: labels.moveLeft },
        { name: 'ArrowRight', label: labels.moveRight },
        { name: 'ArrowUp', label: labels.moveUpward },
        { name: 'ArrowDown', label: labels.moveDownward },
      ]}
      onAccessibilityAction={({ nativeEvent }) => act(nativeEvent.actionName)}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={[
        styles.stage,
        place,
        { backgroundColor: scheme === 'dark' ? colors.surface : colors.ink },
        ring,
      ]}
    >
      {width > 0 && (
        <>
          <View
            style={[
              styles.photo,
              shown,
              {
                left: width / 2 - value.x * shown.width,
                top: HEIGHT / 2 - value.y * shown.height,
              },
            ]}
          >
            {picture}
          </View>
          <Frame {...frame} />
        </>
      )}
    </LeftToRight>
  );
};

/** Hand the value to `cropArea` to know which pixels to keep. */
const CropField: FC<CropFieldProps> = ({
  label,
  picture,
  size,
  shape = 1,
  value: given,
  onChange,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const value = clampCrop(given, size, shape);
  const area = cropArea(value, size, shape);
  const count = numberFormatter(locale);

  return (
    <View style={styles.field}>
      <Group>
        <Stage
          label={label}
          picture={picture}
          size={size}
          shape={shape}
          value={value}
          onChange={onChange}
        />
        <PanelRow>
          <View style={styles.zoom}>
            <Slider
              label={labels.zoom}
              value={Math.round(value.zoom * PERCENT)}
              min={PERCENT}
              max={MAX_ZOOM * PERCENT}
              step={5}
              format={(zoom) =>
                numberFormatter(locale, { style: 'percent' }).format(zoom / PERCENT)
              }
              onChange={(zoom) =>
                onChange(clampCrop({ ...value, zoom: zoom / PERCENT }, size, shape))
              }
            />
          </View>
        </PanelRow>
      </Group>
      <Text variant="small" color="muted" role="status">
        {labels.pixels(count.format(area.width), count.format(area.height))}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 7 },
  stage: {
    height: HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    userSelect: 'none',
  },
  photo: { position: 'absolute', pointerEvents: 'none' },
  shade: {
    position: 'absolute',
    borderWidth: SHADE,
    pointerEvents: 'none',
  },
  frame: { borderWidth: 3, borderColor: 'rgb(255, 255, 255)', pointerEvents: 'none' },
  upright: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  level: {
    position: 'absolute',
    start: 0,
    end: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  zoom: { flex: 1 },
});

export { CropField, type CropFieldProps };
