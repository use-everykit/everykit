import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useNumber } from '../base';
import { SliderTrack } from './SliderTrack';

interface SliderProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  /** Adds the unit, as in "18 km". */
  readonly format?: (value: number) => string;
  readonly disabled?: boolean;
}

const Slider: FC<SliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format: ownFormat,
  disabled = false,
}) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text weight="semibold">{format(value)}</Text>
      </View>
      <SliderTrack
        label={label}
        value={value}
        text={format(value)}
        scale={{ min, max, step }}
        disabled={disabled}
        onChange={onChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  label: { flexGrow: 1 },
});

export { Slider, type SliderProps };
