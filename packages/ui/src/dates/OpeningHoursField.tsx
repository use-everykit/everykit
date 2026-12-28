import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import {
  ALONE,
  gapForRing,
  Group,
  PlaceContext,
  Text,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { Switch } from '../choices';
import { useFontScale, useLabels, useLocale, useScript, useTheme } from '../theme';
import { weekdaysFrom, type Weekday } from './day';
import { formatTime, weekdayName } from './format';
import { type WeekHours } from './hours';
import { type TimeRange } from './time';
import { TimeButton } from './TimeButton';

interface OpeningHoursFieldProps {
  readonly value: WeekHours;
  readonly onChange: (value: WeekHours) => void;
  readonly weekStart?: Weekday;
}

interface DayRowProps {
  readonly weekday: Weekday;
  readonly ranges: readonly TimeRange[];
  readonly onChange: (weekday: Weekday, ranges: readonly TimeRange[]) => void;
}

interface TimeProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (time: string) => void;
}

/** What a day starts with when it is switched on. */
const USUAL_HOURS: readonly TimeRange[] = [{ from: '09:00', until: '17:00' }];
/** Together with the name of the day, which Arabic does not shorten. */
const SWITCH_WIDTH: number = 114;
const JOINED_SWITCH_WIDTH: number = 130;

const Time: FC<TimeProps> = ({ label, value, onChange }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();

  return (
    <TimeButton
      label={label}
      value={value}
      onChange={onChange}
      style={[styles.time, place, { backgroundColor: colors.canvas }]}
    >
      <Text>{formatTime(value, locale)}</Text>
    </TimeButton>
  );
};

const DayRow: FC<DayRowProps> = ({ weekday, ranges, onChange }) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const switchWidth = useScript().isJoined ? JOINED_SWITCH_WIDTH : SWITCH_WIDTH;
  const isOpen = ranges.length > 0;
  const name = weekdayName(weekday, locale);

  const change = (index: number, times: Partial<TimeRange>): void =>
    onChange(
      weekday,
      ranges.map((range, at) => (at === index ? { ...range, ...times } : range)),
    );

  return (
    <View
      style={[
        styles.day,
        place,
        isOpen
          ? { backgroundColor: colors.surface, borderColor: colors.surface }
          : { borderColor: colors.line },
      ]}
    >
      <PlaceContext value={ALONE}>
        <View style={{ width: switchWidth * fontScale }}>
          <Switch value={isOpen} onChange={(opens) => onChange(weekday, opens ? USUAL_HOURS : [])}>
            {weekdayName(weekday, locale, 'short')}
          </Switch>
        </View>
        {isOpen ? (
          <View style={styles.ranges}>
            {ranges.map(({ from, until }, index) => (
              <Group key={index} direction="row" equal>
                <Time
                  label={labels.opens(name)}
                  value={from}
                  onChange={(time) => change(index, { from: time })}
                />
                <Time
                  label={labels.closes(name)}
                  value={until}
                  onChange={(time) => change(index, { until: time })}
                />
              </Group>
            ))}
          </View>
        ) : (
          <Text variant="small" color="muted">
            {labels.closed}
          </Text>
        )}
      </PlaceContext>
    </View>
  );
};

const MemoDayRow = memo(DayRow);

const OpeningHoursField: FC<OpeningHoursFieldProps> = ({ value, onChange, weekStart = 'mon' }) => {
  const labels = useLabels();
  const locale = useLocale();
  const week = weekdaysFrom(weekStart);
  const firstHours = value[weekStart];
  const others = week.slice(1).filter((weekday) => value[weekday].length > 0);

  const change = useStableHandler((weekday: Weekday, ranges: readonly TimeRange[]): void =>
    onChange({ ...value, [weekday]: ranges }),
  );

  const copyFirst = (): void =>
    onChange(
      others.reduce<WeekHours>((hours, weekday) => ({ ...hours, [weekday]: firstHours }), value),
    );

  return (
    <View style={styles.field}>
      <Group>
        {week.map((weekday) => (
          <MemoDayRow key={weekday} weekday={weekday} ranges={value[weekday]} onChange={change} />
        ))}
      </Group>
      {firstHours.length > 0 && others.length > 0 && (
        <Button variant="secondary" icon="copy" onPress={copyFirst}>
          {labels.copyHours(weekdayName(weekStart, locale))}
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 12 },
  day: {
    minHeight: 60,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    // The first 8 make up for the negative margin that RING_ROOM gives the switch.
    columnGap: 8 + gapForRing(4),
    rowGap: 6,
    borderWidth: 1.5,
    paddingHorizontal: 10.5,
    paddingVertical: 6,
  },
  ranges: { flexGrow: 1, flexBasis: 170, gap: 6 },
  time: { minHeight: 44, alignItems: 'center', justifyContent: 'center', padding: 4 },
});

export { OpeningHoursField, type OpeningHoursFieldProps };
