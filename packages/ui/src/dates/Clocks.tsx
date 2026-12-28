import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatDay, Group, Text, usePlaceStyle, useRoom } from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { useMinute } from './clock';
import { formatTime } from './format';
import { HOUR, toTime } from './time';
import { minutesAhead, wallClock, type WallClock } from './wallClock';

interface ClockPlace {
  readonly id: string;
  readonly name: string;
  readonly detail?: string;
  /** Such as `Asia/Tokyo`. */
  readonly timeZone: string;
}

interface ClocksProps {
  readonly places: readonly ClockPlace[];
  /** The time zone to compare with. The time zone of the device when left out. */
  readonly home?: string;
  /** A timestamp in milliseconds. Follows the clock of the device when left out. */
  readonly now?: number;
}

interface PlaceRowProps {
  readonly place: ClockPlace;
  readonly there: WallClock;
  readonly here: WallClock;
  /** Puts the time below the name. */
  readonly isNarrow: boolean;
}

const ROW_HEIGHT: number = 72;
const STACK_BELOW: number = 260;
const MORNING: number = 7 * HOUR;
const BEDTIME: number = 22 * HOUR;

const PlaceRow: FC<PlaceRowProps> = ({ place: { name, detail }, there, here, isNarrow }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const isNight = there.minutes < MORNING || there.minutes >= BEDTIME;
  const quiet = isNight ? 'onTint' : 'muted';

  const ahead = minutesAhead(there, here);
  const apart = [Math.floor(Math.abs(ahead) / HOUR), Math.abs(ahead) % HOUR] as const;
  const difference = ahead > 0 ? labels.aheadBy(...apart) : labels.behindBy(...apart);
  const away =
    there.day === here.day
      ? difference
      : labels.joined([difference, formatDay(there.day, locale, { weekday: 'long' })]);

  return (
    <View
      style={[styles.place, place, { backgroundColor: isNight ? colors.tint : colors.surface }]}
    >
      <Icon
        name={isNight ? 'moon' : 'sun'}
        variant={isNight ? 'solid' : 'line'}
        color={isNight ? 'onTint' : 'ink'}
        label={isNight ? labels.nighttime : labels.daytime}
      />
      <View style={isNarrow ? styles.stacked : styles.text}>
        <View style={!isNarrow && styles.name}>
          <Text color={isNight ? 'onTint' : 'ink'}>{name}</Text>
          {detail !== undefined && (
            <Text variant="small" color={quiet}>
              {detail}
            </Text>
          )}
        </View>
        <View style={!isNarrow && styles.time}>
          <Text variant="heading" role="presentation" color={isNight ? 'onTint' : 'ink'}>
            {formatTime(toTime(there.minutes), locale)}
          </Text>
          <Text variant="small" color={quiet} style={!isNarrow && styles.difference}>
            {ahead === 0 ? labels.sameTime : away}
          </Text>
        </View>
      </View>
    </View>
  );
};

const Clocks: FC<ClocksProps> = ({ places, home, now: givenNow }) => {
  const minute = useMinute();
  const { room, onLayout } = useRoom();
  const now = givenNow ?? minute;
  if (now === undefined) return <View style={{ minHeight: places.length * ROW_HEIGHT }} />;

  return (
    <Group role="list" onLayout={onLayout}>
      {places.map((place) => (
        <PlaceRow
          key={place.id}
          place={place}
          there={wallClock(now, place.timeZone)}
          here={wallClock(now, home)}
          isNarrow={room < STACK_BELOW}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  place: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1, flexDirection: 'row', gap: 12 },
  stacked: { flex: 1, gap: 4 },
  name: { flexGrow: 1, flexShrink: 0, maxWidth: '60%' },
  time: { flexGrow: 1, flexShrink: 1, alignItems: 'flex-end' },
  difference: { textAlign: 'end' },
});

export { Clocks, type ClockPlace, type ClocksProps };
