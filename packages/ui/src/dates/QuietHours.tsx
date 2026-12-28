import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatShortTime, formatTime } from './format';
import { HOUR, minutesUntil, toTime, type TimeRange } from './time';
import { TimeButton } from './TimeButton';

interface QuietHoursProps {
  readonly value: TimeRange;
  readonly onChange: (value: TimeRange) => void;
}

interface TimeProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (time: string) => void;
}

const HOURS: readonly number[] = Array.from({ length: 24 }, (_, hour) => hour);
const NAMED_HOURS: readonly string[] = ['00:00', '06:00', '12:00', '18:00'];
const CORNER: number = 13;

const Time: FC<TimeProps> = ({ label, value, onChange }) => {
  const { colors } = useTheme();
  const locale = useLocale();
  const place = usePlaceStyle();

  return (
    <TimeButton
      label={label}
      value={value}
      onChange={onChange}
      style={[styles.time, place, { backgroundColor: colors.surface }]}
    >
      <Text variant="small">{label}</Text>
      <View style={styles.clock}>
        <Text
          variant="heading"
          role="presentation"
          maxFontSizeMultiplier={1.2}
          style={styles.clockText}
        >
          {formatTime(value, locale)}
        </Text>
        <Icon name="clock" size={19} />
      </View>
    </TimeButton>
  );
};

const QuietHours: FC<QuietHoursProps> = ({ value, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const length = minutesUntil(value.from, value.until);

  // An hour counts when most of it is quiet.
  const isQuiet = (hour: number): boolean =>
    minutesUntil(value.from, toTime(hour * HOUR + HOUR / 2)) < length;

  return (
    <View style={styles.quiet}>
      <View aria-hidden style={styles.scale}>
        <View style={styles.night}>
          {HOURS.map((hour) => {
            const quiet = isQuiet(hour);
            const isStart = hour === 0 || isQuiet(hour - 1) !== quiet;
            const isEnd = hour === HOURS.length - 1 || isQuiet(hour + 1) !== quiet;
            return (
              <View
                key={hour}
                style={[
                  styles.hour,
                  { backgroundColor: quiet ? colors.primary : colors.accent },
                  isStart && styles.start,
                  isEnd && styles.end,
                ]}
              />
            );
          })}
        </View>
        <View style={styles.names}>
          {NAMED_HOURS.map((time) => (
            <Text key={time} variant="small" color="muted" style={styles.name}>
              {formatShortTime(time, locale)}
            </Text>
          ))}
        </View>
      </View>
      <Group direction="row" equal>
        <Time
          label={labels.from}
          value={value.from}
          onChange={(from) => onChange({ ...value, from })}
        />
        <Time
          label={labels.until}
          value={value.until}
          onChange={(until) => onChange({ ...value, until })}
        />
      </Group>
      <Text aria-live="polite">{labels.quietFor(Math.floor(length / HOUR), length % HOUR)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  quiet: { gap: 12 },
  scale: { gap: 6 },
  night: { flexDirection: 'row', gap: 1 },
  hour: { flex: 1, height: 54 },
  start: { borderTopStartRadius: CORNER, borderBottomStartRadius: CORNER },
  end: { borderTopEndRadius: CORNER, borderBottomEndRadius: CORNER },
  names: { flexDirection: 'row' },
  name: { flex: 1 },
  time: { justifyContent: 'space-between', gap: 4, paddingHorizontal: 13, paddingVertical: 11 },
  clock: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 6 },
  clockText: { flexShrink: 1 },
});

export { QuietHours, type QuietHoursProps };
