import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, Group, radioKeys, SideScroll, Text, usePlaceStyle, useRoom } from '../base';
import { Card } from '../content';
import { formatShortTime, formatTime } from '../dates';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatDegrees } from './degrees';

interface WeatherHour {
  /** On the 24 hour clock, such as `14:00`. */
  readonly time: string;
  readonly degrees: number;
  readonly icon: IconName;
  /** Such as "Rain, easing off". */
  readonly text: string;
}

interface WeatherNowProps {
  readonly place: string;
  /** Up to a day of them. The first one is now. */
  readonly hours: readonly WeatherHour[];
  /** The time of the hour that shows large. */
  readonly value: string;
  readonly onChange: (value: string) => void;
}

interface HourTileProps {
  readonly hour: WeatherHour;
  readonly isNow: boolean;
  readonly checked: boolean;
  readonly onPick: (time: string) => void;
}

const STACK_BELOW: number = 220;

const HourTile: FC<HourTileProps> = ({ hour, isNow, checked, onPick }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const { time, degrees, icon, text } = hour;
  const name = isNow ? labels.now : formatShortTime(time, locale);
  const warmth = formatDegrees(degrees, locale);
  const color = checked ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="radio"
      label={`${name}, ${warmth}, ${text}`}
      checked={checked}
      isTabStop={checked}
      onPress={() => onPick(time)}
      style={[styles.hour, place, { backgroundColor: checked ? colors.primary : colors.surface }]}
    >
      <Text color={color}>{name}</Text>
      <Icon name={icon} color={color} />
      <Text weight="semibold" color={color}>
        {warmth}
      </Text>
    </Choice>
  );
};

const MemoHourTile = memo(HourTile);

const WeatherNow: FC<WeatherNowProps> = ({ place, hours, value, onChange }) => {
  const labels = useLabels();
  const locale = useLocale();
  const { room, onLayout } = useRoom();
  const index = Math.max(
    0,
    hours.findIndex((hour) => hour.time === value),
  );
  const chosen = hours[index];
  if (chosen === undefined) return null;

  return (
    <Group onLayout={onLayout}>
      <Card style={[styles.sky, room >= STACK_BELOW && styles.beside]}>
        <View aria-live="polite" style={styles.words}>
          <Text>
            {index === 0
              ? labels.placeNow(place)
              : labels.placeAt(place, formatTime(chosen.time, locale))}
          </Text>
          <Text weight="semibold" maxFontSizeMultiplier={1.4} style={styles.degrees}>
            {formatDegrees(chosen.degrees, locale)}
          </Text>
          <Text>{chosen.text}</Text>
        </View>
        <Icon name={chosen.icon} variant="tint" size={104} color="primary" />
      </Card>
      <SideScroll hasRingRoom contentContainerStyle={styles.hours}>
        <Group
          {...radioKeys}
          direction="row"
          role="radiogroup"
          aria-label={labels.hours}
          style={styles.hours}
        >
          {hours.map((hour, at) => (
            <MemoHourTile
              key={hour.time}
              hour={hour}
              isNow={at === 0}
              checked={at === index}
              onPick={onChange}
            />
          ))}
        </Group>
      </SideScroll>
    </Group>
  );
};

const styles = StyleSheet.create({
  sky: { gap: 14, paddingHorizontal: 16, paddingVertical: 14 },
  beside: { flexDirection: 'row', alignItems: 'center' },
  words: { flexGrow: 1, flexShrink: 1, gap: 6 },
  degrees: { fontSize: 54, lineHeight: 58, letterSpacing: -2.4 },
  hours: { flexGrow: 1 },
  hour: {
    flexGrow: 1,
    minWidth: 58,
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
});

export { WeatherNow, type WeatherHour, type WeatherNowProps };
