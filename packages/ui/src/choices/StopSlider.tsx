import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useTheme } from '../theme';
import { SliderTrack } from './SliderTrack';

interface Stop<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly detail?: string;
}

interface StopSliderProps<Value extends string> {
  readonly label: string;
  /** From the least to the most. */
  readonly stops: readonly Stop<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

/** A slider with a few named positions in place of numbers. */
const StopSlider = <Value extends string>({
  label,
  stops,
  value,
  onChange,
}: StopSliderProps<Value>): ReactElement => {
  const { colors } = useTheme();
  const chosen = stops.findIndex((stop) => stop.value === value);
  const stop = stops[chosen];

  return (
    <View style={styles.slider}>
      <View>
        <Text variant="title">{stop?.label}</Text>
        {stop?.detail !== undefined && <Text>{stop.detail}</Text>}
      </View>
      <View>
        <SliderTrack
          label={label}
          value={chosen}
          text={stop?.label ?? ''}
          scale={{ min: 0, max: stops.length - 1, step: 1 }}
          onChange={(index) => {
            const next = stops[index];
            if (next !== undefined) onChange(next.value);
          }}
        />
        <View style={styles.marks}>
          {stops.map((mark, index) => (
            <View
              key={mark.value}
              style={[
                styles.mark,
                index === chosen
                  ? [styles.chosen, { backgroundColor: colors.primary }]
                  : { backgroundColor: colors.line },
              ]}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slider: { gap: 8 },
  marks: {
    height: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // Puts each mark below the middle of the thumb at that stop.
    paddingHorizontal: 9,
  },
  mark: { width: 4, height: 9, borderRadius: 2 },
  chosen: { height: 14 },
});

export { StopSlider, type Stop, type StopSliderProps };
