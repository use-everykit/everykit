import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group } from '../base';
import { useLabels, useTheme } from '../theme';
import { MessagePage } from './MessagePage';

interface TrialNoticeProps {
  /** The number of days in the trial. */
  readonly length: number;
  readonly daysLeft: number;
  readonly title: string;
  /** Says when money is taken, and how much. */
  readonly text: string;
  readonly onEnd: () => void;
  readonly onKeep: () => void;
}

const TrialNotice: FC<TrialNoticeProps> = ({ length, daysLeft, title, text, onEnd, onKeep }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const today = Math.min(length, length - daysLeft + 1);

  return (
    <MessagePage
      top={
        <View accessible role="img" aria-label={labels.dayOf(today, length)} style={styles.days}>
          {Array.from({ length }, (_, day) => (
            <View
              key={day}
              style={[
                styles.day,
                { backgroundColor: day < length - daysLeft ? colors.tint : colors.primary },
              ]}
            />
          ))}
        </View>
      }
      title={title}
      text={text}
    >
      <Group direction="row" equal>
        <Button variant="secondary" onPress={onEnd}>
          {labels.endNow}
        </Button>
        <Button onPress={onKeep}>{labels.keepIt}</Button>
      </Group>
    </MessagePage>
  );
};

const styles = StyleSheet.create({
  days: { flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 12 },
  day: { flex: 1, height: 38, borderRadius: 3 },
});

export { TrialNotice, type TrialNoticeProps };
