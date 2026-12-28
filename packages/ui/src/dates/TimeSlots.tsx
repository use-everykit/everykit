import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, radioKeys, tabStop, Text, useRoom, useStableHandler } from '../base';
import { useLocale, useTheme } from '../theme';
import { formatTime } from './format';

interface TimeSlot {
  /** On the 24 hour clock, such as `14:20`. */
  readonly time: string;
  readonly disabled?: boolean;
}

interface TimeSlotsProps {
  readonly label: string;
  readonly slots: readonly TimeSlot[];
  readonly value: string | undefined;
  readonly onChange: (time: string) => void;
}

interface SlotProps extends TimeSlot {
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (time: string) => void;
}

const GAP: number = 8;
/** Enough for a time such as 10:30 PM. */
const SLOT_WIDTH: number = 90;
const USUAL_COLUMNS: number = 3;

const Slot: FC<SlotProps> = ({ time, disabled = false, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const text = formatTime(time, locale);

  return (
    <Choice
      role="radio"
      label={text}
      checked={checked}
      disabled={disabled}
      fades={false}
      isTabStop={isTabStop}
      onPress={() => onPick(time)}
      style={[
        styles.slot,
        !disabled && { backgroundColor: checked ? colors.primary : colors.surface },
      ]}
    >
      <Text
        weight={checked ? 'semibold' : 'regular'}
        color={checked ? 'onPrimary' : disabled ? 'muted' : 'ink'}
        style={disabled && styles.struck}
      >
        {text}
      </Text>
    </Choice>
  );
};

const MemoSlot = memo(Slot);

const TimeSlots: FC<TimeSlotsProps> = ({ label, slots, value, onChange }) => {
  const { room, onLayout } = useRoom();
  const pick = useStableHandler(onChange);
  const free = slots.filter(({ disabled }) => disabled !== true);
  const stop = tabStop(
    free.map(({ time }) => ({ value: time })),
    value,
  );
  const columns = Number.isFinite(room)
    ? Math.max(1, Math.floor((room + GAP) / (SLOT_WIDTH + GAP)))
    : USUAL_COLUMNS;
  const rows = Array.from({ length: Math.ceil(slots.length / columns) }, (_, row) =>
    slots.slice(row * columns, (row + 1) * columns),
  );

  return (
    <View
      {...radioKeys}
      role="radiogroup"
      aria-label={label}
      onLayout={onLayout}
      style={styles.rows}
    >
      {rows.map((row, index) => (
        <View key={index} style={styles.row}>
          {row.map((slot) => (
            <MemoSlot
              key={slot.time}
              {...slot}
              checked={slot.time === value}
              isTabStop={slot.time === stop}
              onPick={pick}
            />
          ))}
          {Array.from({ length: columns - row.length }, (_, blank) => (
            <View key={blank} style={styles.blank} />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  rows: { gap: GAP },
  row: { flexDirection: 'row', gap: GAP },
  slot: {
    flex: 1,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    padding: 4,
  },
  blank: { flex: 1, padding: 4 },
  struck: { textDecorationLine: 'line-through' },
});

export { TimeSlots, type TimeSlot, type TimeSlotsProps };
