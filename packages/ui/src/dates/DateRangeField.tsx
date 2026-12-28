import { memo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import {
  Choice,
  formatDay,
  Group,
  radioKeys,
  Text,
  Tile,
  TileGrid,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { useToday } from './clock';
import {
  addDays,
  dayOfMonth,
  daysBetween,
  daysFrom,
  moveEnd,
  weekdayOf,
  type DateRange,
  type RangeEnd,
} from './day';
import { useColumnNames } from './useColumnNames';

interface DateRangeFieldProps {
  /** What the two ends are called, such as "Arrive" and "Leave". */
  readonly names: readonly [from: string, until: string];
  readonly value: DateRange | undefined;
  readonly onChange: (range: DateRange) => void;
  /** Today when left out. */
  readonly min?: string;
  readonly max?: string;
}

interface EndProps {
  readonly name: string;
  readonly day: string | undefined;
  readonly checked: boolean;
  readonly onPress: () => void;
}

interface DayTileProps {
  readonly day: string;
  readonly name: string;
  readonly isEnd: boolean;
  readonly isBetween: boolean;
  readonly disabled: boolean;
  /** How far the name of the day may grow. */
  readonly largestName: number;
  readonly onPick: (day: string) => void;
}

const DAYS_SHOWN: number = 7;
const NAME_SIZE: number = 14.5;
const LARGEST_NAME: number = 1.3;

const End: FC<EndProps> = ({ name, day, checked, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const text =
    day === undefined
      ? labels.chooseDay
      : formatDay(day, locale, { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <Choice
      role="radio"
      label={`${name}, ${text}`}
      checked={checked}
      isTabStop={checked}
      onPress={onPress}
      style={[
        styles.end,
        place,
        {
          backgroundColor: colors.surface,
          borderColor: checked ? colors.primary : colors.surface,
        },
      ]}
    >
      <Text>{name}</Text>
      <Text variant="small" color="muted">
        {text}
      </Text>
    </Choice>
  );
};

const DayTile: FC<DayTileProps> = ({
  day,
  name,
  isEnd,
  isBetween,
  disabled,
  largestName,
  onPick,
}) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const color = isEnd ? 'onPrimary' : isBetween ? 'onTint' : disabled ? 'muted' : 'ink';

  return (
    <Tile
      role="checkbox"
      label={formatDay(day, locale, { weekday: 'long', day: 'numeric', month: 'long' })}
      checked={isEnd}
      disabled={disabled}
      fades={false}
      onPress={() => onPick(day)}
      style={[styles.day, isBetween && { backgroundColor: colors.tint }]}
    >
      <Text variant="small" color={color} maxFontSizeMultiplier={largestName}>
        {name}
      </Text>
      <Text
        weight={disabled && !isEnd && !isBetween ? 'regular' : 'semibold'}
        color={color}
        maxFontSizeMultiplier={1.4}
      >
        {dayOfMonth(day)}
      </Text>
    </Tile>
  );
};

const MemoDayTile = memo(DayTile);

/** For a stay that lasts at least one night. */
const DateRangeField: FC<DateRangeFieldProps> = ({ names, value, onChange, min, max }) => {
  const labels = useLabels();
  const locale = useLocale();
  const earliest = useToday(min);
  const [end, setEnd] = useState<RangeEnd>('from');
  const [turnedTo, setTurnedTo] = useState<string | undefined>(undefined);

  const { from, until } = value ?? {};
  const start = turnedTo ?? (from === undefined ? earliest : addDays(from, -1));
  const days = start === undefined ? [] : daysFrom(start, DAYS_SHOWN);
  const {
    names: dayNames,
    largestScale,
    onLayout,
  } = useColumnNames(days.map(weekdayOf), NAME_SIZE, LARGEST_NAME);

  const pick = useStableHandler((day: string): void => {
    // The strip stays where it is, so that the days do not move away from the finger.
    setTurnedTo(start);
    onChange(moveEnd(value, end, day));
    setEnd('until');
  });

  if (start === undefined || earliest === undefined) return <View style={styles.waiting} />;
  const last = addDays(start, DAYS_SHOWN - 1);

  const isDisabled = (day: string): boolean =>
    day < earliest ||
    (max !== undefined && day > max) ||
    (end === 'until' && from !== undefined && day <= from);

  return (
    <View style={styles.field}>
      <Group>
        <Group {...radioKeys} direction="row" equal role="radiogroup" aria-label={names.join(', ')}>
          <End name={names[0]} day={from} checked={end === 'from'} onPress={() => setEnd('from')} />
          <End
            name={names[1]}
            day={until}
            checked={end === 'until'}
            onPress={() => setEnd('until')}
          />
        </Group>
        <TileGrid columns={DAYS_SHOWN} role="group" aria-label={labels.days} onLayout={onLayout}>
          {days.map((day, index) => (
            <MemoDayTile
              key={day}
              day={day}
              name={dayNames[index] ?? ''}
              isEnd={day === from || day === until}
              isBetween={from !== undefined && until !== undefined && day > from && day < until}
              disabled={isDisabled(day)}
              largestName={largestScale}
              onPick={pick}
            />
          ))}
        </TileGrid>
      </Group>
      <View style={styles.footer}>
        <Text variant="small" color="muted" aria-live="polite" style={styles.nights}>
          {from === undefined || until === undefined ? '' : labels.nights(daysBetween(from, until))}
        </Text>
        <Text variant="label">{formatDay(last, locale, { month: 'long', year: 'numeric' })}</Text>
        <Group direction="row">
          <IconButton
            icon="back"
            label={labels.previousWeek}
            size="small"
            disabled={start <= earliest}
            onPress={() => setTurnedTo(addDays(start, -DAYS_SHOWN))}
          />
          <IconButton
            icon="next"
            label={labels.nextWeek}
            size="small"
            disabled={max !== undefined && last >= max}
            onPress={() => setTurnedTo(addDays(start, DAYS_SHOWN))}
          />
        </Group>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 10 },
  end: { borderWidth: 3, paddingHorizontal: 13, paddingVertical: 8 },
  day: { minHeight: 58, paddingHorizontal: 1 },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 12,
    rowGap: 6,
  },
  nights: { flexGrow: 1 },
  waiting: { minHeight: 176 },
});

export { DateRangeField, type DateRangeFieldProps };
