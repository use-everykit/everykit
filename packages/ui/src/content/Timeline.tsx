import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useLabels, useTheme } from '../theme';

interface TimelineStep {
  readonly id: string;
  readonly title: string;
  readonly detail?: string;
  /** Such as "Today" or "14:20". */
  readonly time?: string;
}

interface TimelineProps {
  readonly steps: readonly TimelineStep[];
  /** The step that is under way. The ones before it are done. */
  readonly current: string;
}

interface StepProps extends Omit<TimelineStep, 'id'> {
  readonly isPassed: boolean;
  readonly isCurrent: boolean;
  readonly isLast: boolean;
}

const Step: FC<StepProps> = ({ title, detail, time, isPassed, isCurrent, isLast }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const isReached = isPassed || isCurrent;
  const state = isCurrent ? labels.inProgress : isPassed ? labels.done : labels.notDone;

  return (
    <View
      accessible
      role="listitem"
      aria-label={[title, detail, time, state].filter(Boolean).join(', ')}
      style={styles.step}
    >
      <View style={styles.rail}>
        <View
          style={[
            styles.dot,
            isReached
              ? { backgroundColor: colors.primary }
              : { borderWidth: 3, borderColor: colors.line },
          ]}
        />
        {!isLast && (
          <View
            style={[styles.line, { backgroundColor: isPassed ? colors.primary : colors.tint }]}
          />
        )}
      </View>
      <View style={[styles.text, !isLast && styles.above]}>
        <Text weight="semibold">{title}</Text>
        {detail !== undefined && (
          <Text variant="small" color="muted">
            {detail}
          </Text>
        )}
      </View>
      {time !== undefined && (
        <Text variant="small" color="muted" style={styles.time}>
          {time}
        </Text>
      )}
    </View>
  );
};

const MemoStep = memo(Step);

const Timeline: FC<TimelineProps> = ({ steps, current }) => {
  const currentIndex = steps.findIndex(({ id }) => id === current);

  return (
    <View role="list">
      {steps.map(({ id, ...step }, index) => (
        <MemoStep
          key={id}
          {...step}
          isPassed={index < currentIndex}
          isCurrent={index === currentIndex}
          isLast={index === steps.length - 1}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  step: { flexDirection: 'row', gap: 14 },
  rail: { alignItems: 'center', gap: 3, paddingBottom: 3 },
  dot: { width: 27, height: 27, borderRadius: 14 },
  line: { width: 5, flex: 1, minHeight: 24, borderRadius: 2 },
  text: { flex: 1 },
  above: { paddingBottom: 20 },
  time: { maxWidth: '35%', paddingTop: 2 },
});

export { Timeline, type TimelineProps, type TimelineStep };
