import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useColumnText, usePlaceStyle } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface StreakDay {
  /** As short as "Mo". */
  readonly label: string;
  readonly done: boolean;
}

interface StreakProps {
  readonly count: number;
  /** What the number counts, such as "days of Portuguese in a row". */
  readonly title: string;
  readonly week: readonly StreakDay[];
  readonly note?: { readonly icon: IconName; readonly text: string };
}

interface DayProps extends StreakDay {
  /** How far the name of the day may grow. */
  readonly largestName: number;
}

const NAME_SIZE: number = 15;
const LARGEST_NAME: number = 1.6;

const Day: FC<DayProps> = ({ label, done, largestName }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View
      accessible
      role="img"
      aria-label={`${label}, ${done ? labels.done : labels.notDone}`}
      style={[styles.day, place, { backgroundColor: done ? colors.primary : colors.surface }]}
    >
      <Text
        variant="label"
        weight={done ? 'semibold' : 'regular'}
        color={done ? 'onPrimary' : 'ink'}
        maxFontSizeMultiplier={largestName}
      >
        {label}
      </Text>
    </View>
  );
};

const Streak: FC<StreakProps> = ({ count, title, week, note }) => {
  const names = week.map(({ label }) => label);
  const { largestScale, onLayout } = useColumnText(names, NAME_SIZE, LARGEST_NAME);

  return (
    <View style={styles.streak}>
      <View>
        <Text variant="display" color="primary" role="none" style={styles.count}>
          {count}
        </Text>
        <Text variant="heading">{title}</Text>
      </View>
      <Group direction="row" equal onLayout={onLayout}>
        {week.map((day) => (
          <Day key={day.label} {...day} largestName={largestScale} />
        ))}
      </Group>
      {note !== undefined && (
        <View style={styles.note}>
          <Icon name={note.icon} size={19} />
          <Text style={styles.noteText}>{note.text}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  streak: { gap: 12 },
  count: { fontSize: 80, lineHeight: 84, letterSpacing: -4 },
  day: { minHeight: 46, alignItems: 'center', justifyContent: 'center' },
  note: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  noteText: { flex: 1 },
});

export { Streak, type StreakDay, type StreakProps };
