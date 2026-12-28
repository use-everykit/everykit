import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { decimalSeparator, fontStyle, Group, useRoom } from '../base';
import { useLocale, useTheme } from '../theme';
import { Field } from './Field';
import { FieldBox } from './FieldBox';
import { usePair } from './usePair';

interface UnitFieldProps {
  readonly label?: string;
  /** The names of both units, such as cups and grams. */
  readonly units: readonly [first: string, second: string];
  /** An amount in the first unit. */
  readonly value: number | undefined;
  readonly onChange: (value: number | undefined) => void;
  readonly convert: (first: number) => number;
  readonly convertBack: (second: number) => number;
  readonly hint?: string;
}

const PLACES = [2, 1] as const;
const STACK_BELOW: number = 230;

/** Converts while people type, on either side. */
const UnitField: FC<UnitFieldProps> = ({ label, units, hint, ...amount }) => {
  const { fonts } = useTheme();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const isRow = room >= STACK_BELOW;
  const sides = usePair({ ...amount, places: PLACES, separator: decimalSeparator(locale), locale });

  return (
    <View onLayout={onLayout}>
      <Field label={label} hint={hint}>
        <Group direction={isRow ? 'row' : 'column'}>
          {sides.map((side, index) => (
            <FieldBox
              key={index}
              label={units[index] ?? ''}
              hasCaption
              value={side.value}
              onChange={side.onChange}
              keyboardType="decimal-pad"
              isLeftToRight
              maxFontSizeMultiplier={1.55}
              style={isRow && styles.half}
              inputStyle={[styles.amount, fontStyle(fonts, 'semibold')]}
            />
          ))}
        </Group>
      </Field>
    </View>
  );
};

const styles = StyleSheet.create({
  half: { flex: 1 },
  amount: { fontSize: 28, letterSpacing: -0.8 },
});

export { UnitField, type UnitFieldProps };
