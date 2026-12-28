import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { CheckMark, Choice, numberFormatter, Text, usePlaceStyle } from '../base';
import { FieldBox } from '../fields';
import { useLabels, useLocale, useTheme } from '../theme';
import { useAmount, type AmountOptions } from './useAmount';
import { type WorkoutSet } from './workout';

interface SetRowProps {
  readonly index: number;
  readonly set: WorkoutSet;
  readonly unit: string;
  readonly isNarrow: boolean;
  readonly onChange: (index: number, set: WorkoutSet) => void;
}

interface AmountCellProps extends AmountOptions {
  readonly label: string;
}

const AmountCell: FC<AmountCellProps> = ({ label, ...options }) => {
  const { colors } = useTheme();
  const { value, onChange } = useAmount(options);

  return (
    <FieldBox
      label={label}
      value={value}
      onChange={onChange}
      keyboardType={options.places === 0 ? 'number-pad' : 'decimal-pad'}
      selectTextOnFocus
      maxFontSizeMultiplier={1.55}
      style={[setColumns.amount, styles.cell, { backgroundColor: colors.canvas }]}
      inputStyle={styles.input}
    />
  );
};

const SetRow: FC<SetRowProps> = ({ index, set, unit, isNarrow, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const { weight, reps, done, previous } = set;
  const number = index + 1;
  const color = done ? 'onTint' : 'ink';
  const format = (amount: number | undefined): string =>
    numberFormatter(locale).format(amount ?? 0);
  const last = previous === undefined ? '' : `${format(previous.weight)}×${format(previous.reps)}`;

  return (
    <View style={[place, { backgroundColor: done ? colors.tint : colors.surface }]}>
      <View style={setColumns.row}>
        <Text weight="semibold" color={color} style={setColumns.number}>
          {number}
        </Text>
        {!isNarrow && (
          <Text color={color} style={setColumns.last}>
            {last}
          </Text>
        )}
        <AmountCell
          label={labels.inSet(`${labels.weight}, ${unit}`, number)}
          value={weight}
          places={2}
          onChange={(next) => onChange(index, { ...set, weight: next })}
        />
        <AmountCell
          label={labels.inSet(labels.reps, number)}
          value={reps}
          places={0}
          onChange={(next) => onChange(index, { ...set, reps: next })}
        />
        <Choice
          role="checkbox"
          label={labels.setDone(number)}
          checked={done}
          onPress={() => onChange(index, { ...set, done: !done })}
          style={setColumns.done}
        >
          <CheckMark checked={done} />
        </Choice>
      </View>
      {isNarrow && last !== '' && (
        <Text variant="small" color={color} style={styles.below}>
          {`${labels.lastTime} ${last}`}
        </Text>
      )}
    </View>
  );
};

/** The titles above the rows share these. */
const setColumns = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  number: { minWidth: 26 },
  last: { flex: 1.15 },
  amount: { flex: 1 },
  done: { width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});

const styles = StyleSheet.create({
  cell: {
    minHeight: 44,
    paddingStart: 0,
    paddingEnd: 0,
    borderTopStartRadius: 12,
    borderTopEndRadius: 12,
    borderBottomStartRadius: 12,
    borderBottomEndRadius: 12,
  },
  input: { textAlign: 'center' },
  below: { paddingHorizontal: 12, paddingBottom: 9 },
});

export { setColumns, SetRow, type SetRowProps };
