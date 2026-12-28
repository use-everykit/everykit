import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, formatDay, radioKeys, tabStop, Text, type Option } from '../base';
import { ListItem } from '../content';
import { Field, type FieldMessages } from '../fields';
import { Sheet } from '../overlays';
import { useLabels, useLocale, useTheme } from '../theme';
import { Calendar, type CalendarOptions } from './Calendar';
import { formatTime } from './format';
import { type TimeGridProps } from './TimeGrid';
import { TimeSheet } from './TimeSheet';

interface WhenFieldProps extends FieldMessages, CalendarOptions, Pick<TimeGridProps, 'step'> {
  readonly label: string;
  /** A day and a time without a time zone, such as `2027-01-15T09:00`. */
  readonly value: string | undefined;
  readonly onChange: (value: string) => void;
  /** Values that are picked often, such as "Tomorrow at noon". */
  readonly picks?: readonly Option<string>[];
}

interface PickChipProps {
  readonly label: string;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPress: () => void;
}

/** The time of a day that is picked first. */
const NOON: string = '12:00';

const PickChip: FC<PickChipProps> = ({ label, checked, isTabStop, onPress }) => {
  const { colors } = useTheme();

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: checked ? colors.primary : colors.surface }]}
    >
      <Text
        variant="label"
        weight={checked ? 'semibold' : 'regular'}
        color={checked ? 'onPrimary' : 'ink'}
      >
        {label}
      </Text>
    </Choice>
  );
};

const WhenField: FC<WhenFieldProps> = ({
  label,
  value,
  onChange,
  picks = [],
  step = 5,
  error,
  success,
  hint,
  ...calendarOptions
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const [opened, setOpened] = useState<'day' | 'time' | undefined>(undefined);
  const [day, time = NOON] = value?.split('T') ?? [];
  const stop = tabStop(picks, value);
  const close = (): void => setOpened(undefined);

  return (
    <View style={styles.field}>
      <Field label={label} error={error} success={success} hint={hint}>
        <ListItem
          icon="calendar"
          title={
            day === undefined
              ? labels.chooseDay
              : formatDay(day, locale, {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
          }
          onPress={() => setOpened('day')}
        />
        {day !== undefined && (
          <ListItem
            icon="clock"
            title={formatTime(time, locale)}
            onPress={() => setOpened('time')}
          />
        )}
      </Field>
      {picks.length > 0 && (
        <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.picks}>
          {picks.map((pick) => (
            <PickChip
              key={pick.value}
              label={pick.label}
              checked={pick.value === value}
              isTabStop={pick.value === stop}
              onPress={() => onChange(pick.value)}
            />
          ))}
        </View>
      )}
      <Sheet open={opened === 'day'} onClose={close} title={label}>
        <Calendar
          {...calendarOptions}
          value={day}
          onChange={(picked) => {
            onChange(`${picked}T${time}`);
            close();
          }}
        />
      </Sheet>
      {day !== undefined && (
        <TimeSheet
          open={opened === 'time'}
          onClose={close}
          title={label}
          value={time}
          step={step}
          onChange={(picked) => onChange(`${day}T${picked}`)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 10 },
  picks: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
});

export { WhenField, type WhenFieldProps };
