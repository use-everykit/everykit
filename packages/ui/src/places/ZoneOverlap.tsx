import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { SliderTrack } from '../choices';
import { formatTime, HOUR, toTime, type TimeRange } from '../dates';
import { useLabels, useLocale, useTheme, type ColorName } from '../theme';
import { zoneHours, type HourState, type ZoneHour } from './zoneHours';

interface ZonePerson {
  readonly id: string;
  readonly name: string;
  readonly place: string;
  /** Such as `Asia/Baku`. */
  readonly timeZone: string;
  /** From 09:00 until 19:00 when left out. */
  readonly work?: TimeRange;
}

interface ZoneOverlapProps {
  /** Such as "Hour in Porto". */
  readonly label: string;
  readonly people: readonly ZonePerson[];
  /** The time zone that the hours are counted in. */
  readonly home: string;
  /** The day to compare, as clocks change in spring and autumn. */
  readonly day: string;
  /** An hour from 0 to 23. */
  readonly value: number;
  readonly onChange: (value: number) => void;
}

interface PersonHoursProps {
  readonly name: string;
  readonly hours: readonly ZoneHour[];
  readonly value: number;
}

const WORK: TimeRange = { from: '09:00', until: '19:00' };
const AWAKE: TimeRange = { from: '07:00', until: '23:00' };
const SCALE = { min: 0, max: 23, step: 1 } as const;

const BARS: Readonly<Record<HourState, { readonly height: number; readonly color: ColorName }>> = {
  work: { height: 26, color: 'primary' },
  awake: { height: 17, color: 'tint' },
  asleep: { height: 8, color: 'line' },
};

const PersonHours: FC<PersonHoursProps> = ({ name, hours, value }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const now = hours[value];
  const words = { work: labels.atWork, awake: labels.awake, asleep: labels.asleep };
  const state =
    now === undefined
      ? ''
      : labels.joined([formatTime(toTime(now.minutes), locale), words[now.state]]);

  return (
    <View accessible role="group" aria-label={`${name}, ${state}`} style={styles.person}>
      <View style={styles.words}>
        <Text weight="semibold">{name}</Text>
        <Text>{state}</Text>
      </View>
      <View style={styles.strip}>
        {hours.map((hour, index) => {
          const { height, color } = BARS[hour.state];
          const isChosen = index === value;
          return (
            <View
              key={index}
              style={[styles.hour, isChosen && [styles.chosen, { borderColor: colors.ink }]]}
            >
              <View
                style={[
                  styles.bar,
                  { backgroundColor: colors[color] },
                  isChosen ? styles.filled : { height },
                ]}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
};

const MemoPersonHours = memo(PersonHours);

const ZoneOverlap: FC<ZoneOverlapProps> = ({ label, people, home, day, value, onChange }) => {
  const labels = useLabels();
  const locale = useLocale();
  const rows = people.map(({ id, name, place, timeZone, work = WORK }) => ({
    id,
    name,
    title: labels.joined([name, place]),
    hours: zoneHours(day, home, timeZone, work, AWAKE),
  }));
  const outside = rows.filter((row) => row.hours[value]?.state !== 'work');

  return (
    <View style={styles.zones}>
      {rows.map(({ id, title, hours }) => (
        <MemoPersonHours key={id} name={title} hours={hours} value={value} />
      ))}
      <SliderTrack
        label={label}
        value={value}
        text={formatTime(toTime(value * HOUR), locale)}
        scale={SCALE}
        onChange={onChange}
      />
      <Text role="status">
        {outside.length === 0
          ? labels.everyoneWorks
          : labels.outsideHours(labels.listOf(outside.map((row) => row.name)))}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  zones: { gap: 14 },
  person: { gap: 5 },
  words: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 12,
  },
  strip: { height: 38, flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  hour: { flex: 1, justifyContent: 'flex-end' },
  bar: { borderRadius: 2 },
  chosen: {
    height: 38,
    borderWidth: 2,
    borderRadius: 5,
    marginHorizontal: -3,
    padding: 1,
  },
  filled: { flex: 1 },
});

export { ZoneOverlap, type ZoneOverlapProps, type ZonePerson };
