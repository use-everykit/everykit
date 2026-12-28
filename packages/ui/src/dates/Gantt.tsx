import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { numberFormatter, Text } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { DAYS_IN_WEEK, daysBetween } from './day';

interface GanttTask {
  readonly id: string;
  readonly name: string;
  /** The first and the last day of the work. */
  readonly from: string;
  readonly until: string;
  /** From 0 to 1. */
  readonly done: number;
}

interface GanttProps {
  readonly tasks: readonly GanttTask[];
  /** The first day of the first week. */
  readonly start: string;
  readonly weeks: number;
  readonly today?: string;
}

interface TaskRowProps {
  readonly task: GanttTask;
  readonly start: string;
  readonly days: number;
}

const CORNER: number = 10;

const TaskRow: FC<TaskRowProps> = ({ task: { name, from, until, done }, start, days }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const before = Math.min(days, Math.max(0, daysBetween(start, from)));
  const after = Math.min(days - before, Math.max(0, days - daysBetween(start, until) - 1));
  const percent = numberFormatter(locale, { style: 'percent' }).format(done);
  const waiting = labels.week(Math.floor(before / DAYS_IN_WEEK) + 1);
  const state = done === 0 ? waiting : done === 1 ? labels.done : percent;

  return (
    <View accessible role="listitem" aria-label={`${name}, ${state}`} style={styles.task}>
      <View style={styles.header}>
        <Text style={[styles.name, { backgroundColor: colors.canvas }]}>{name}</Text>
        <Text
          variant="small"
          color="muted"
          style={[styles.state, { backgroundColor: colors.canvas }]}
        >
          {state}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={{ flex: before }} />
        <View style={[styles.bar, { flex: days - before - after }]}>
          {done > 0 && (
            <View
              style={[
                styles.part,
                {
                  flex: done,
                  backgroundColor: colors.primary,
                  borderTopEndRadius: done === 1 ? CORNER : corners.joined,
                  borderBottomEndRadius: done === 1 ? CORNER : corners.joined,
                },
              ]}
            />
          )}
          {done < 1 && (
            <View
              style={[
                styles.part,
                {
                  flex: 1 - done,
                  backgroundColor: colors.tint,
                  borderWidth: 1.5,
                  borderColor: colors.line,
                  borderTopStartRadius: done === 0 ? CORNER : corners.joined,
                  borderBottomStartRadius: done === 0 ? CORNER : corners.joined,
                },
              ]}
            />
          )}
        </View>
        <View style={{ flex: after }} />
      </View>
    </View>
  );
};

const MemoTaskRow = memo(TaskRow);

const Gantt: FC<GanttProps> = ({ tasks, start, weeks, today }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const days = weeks * DAYS_IN_WEEK;
  // The line runs through the middle of the day.
  const passed = today === undefined ? undefined : (daysBetween(start, today) + 0.5) / days;
  const isTodayShown = passed !== undefined && passed > 0 && passed < 1;

  return (
    <View style={styles.chart}>
      <View aria-hidden style={styles.weeks}>
        {Array.from({ length: weeks }, (_, week) => (
          <Text
            key={week}
            variant="small"
            color="muted"
            maxFontSizeMultiplier={1.3}
            style={styles.week}
          >
            {week + 1}
          </Text>
        ))}
      </View>
      <View>
        {isTodayShown && (
          <View
            style={[styles.today, { start: `${passed * 100}%`, backgroundColor: colors.bad }]}
          />
        )}
        <View role="list" style={styles.tasks}>
          {tasks.map((task) => (
            <MemoTaskRow key={task.id} task={task} start={start} days={days} />
          ))}
        </View>
      </View>
      {isTodayShown && (
        <View style={styles.track}>
          <View style={{ flex: passed }} />
          <Text variant="small" weight="semibold" color="bad">
            {labels.today}
          </Text>
          <View style={{ flex: 1 - passed }} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  chart: { gap: 4 },
  weeks: { flexDirection: 'row' },
  week: { flex: 1 },
  tasks: { gap: 14, paddingVertical: 8 },
  task: { gap: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  name: { flexShrink: 1, marginStart: -2, paddingHorizontal: 2 },
  state: { marginEnd: -2, paddingHorizontal: 2 },
  track: { flexDirection: 'row' },
  bar: { height: 24, flexDirection: 'row', gap: 2 },
  part: { borderRadius: CORNER },
  today: { position: 'absolute', top: 0, bottom: 0, width: 2, marginStart: -1 },
});

export { Gantt, type GanttProps, type GanttTask };
