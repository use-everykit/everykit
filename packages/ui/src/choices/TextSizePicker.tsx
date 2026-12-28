import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, radioKeys, Text, Tile } from '../base';
import { useFontScale, useLabels } from '../theme';

interface TextSizePickerProps {
  /** 1 is the normal size. */
  readonly value: number;
  readonly onChange: (scale: number) => void;
  /** Text that people know from the app, to see the size on. */
  readonly sample: string;
  /** The text size of the phone. Read from the phone when left out. */
  readonly systemScale?: number;
}

const SCALES = [1, 1.35, 1.7] as const;
const TEXT_SIZE: number = 17;
const LINE: number = 1.35;

/** The size to start with for a phone that is set to `systemScale`. */
const closestTextSize = (systemScale: number): number => {
  const distance = (scale: number): number => Math.abs(scale - systemScale);
  return SCALES.reduce<number>(
    (best, scale) => (distance(scale) < distance(best) ? scale : best),
    SCALES[0],
  );
};

const TextSizePicker: FC<TextSizePickerProps> = ({ value, onChange, sample, systemScale }) => {
  const labels = useLabels();
  const ownScale = useFontScale();
  const started = closestTextSize(systemScale ?? ownScale);
  const stop = SCALES.find((scale) => scale === value) ?? SCALES[0];
  const sizeOf = (scale: number): { fontSize: number; lineHeight: number } => ({
    fontSize: TEXT_SIZE * scale,
    lineHeight: TEXT_SIZE * scale * LINE,
  });

  return (
    <View style={styles.picker}>
      {/* As high as the sample gets, so that the buttons stay where they are. */}
      <View>
        <Text aria-hidden allowFontScaling={false} style={[sizeOf(SCALES[2]), styles.unseen]}>
          {sample}
        </Text>
        <Text allowFontScaling={false} style={[sizeOf(value), styles.sample]}>
          {sample}
        </Text>
      </View>
      <Group {...radioKeys} direction="row" equal role="radiogroup" aria-label={labels.textSize}>
        {SCALES.map((scale, index) => (
          <Tile
            key={scale}
            label={labels.textSizes[index] ?? ''}
            checked={scale === value}
            isTabStop={scale === stop}
            onPress={() => onChange(scale)}
            style={styles.size}
          >
            <Text
              weight="semibold"
              color={scale === value ? 'onPrimary' : 'ink'}
              allowFontScaling={false}
              style={sizeOf(scale)}
            >
              {labels.letter}
            </Text>
          </Tile>
        ))}
      </Group>
      {started > 1 && value === started && (
        <Text variant="small" color="muted">
          {labels.startedLarge}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  picker: { gap: 14 },
  unseen: { opacity: 0 },
  sample: { position: 'absolute', top: 0, start: 0, end: 0 },
  size: { minHeight: 58 },
});

export { closestTextSize, TextSizePicker, type TextSizePickerProps };
