import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Segments, Text, type Option } from '@everykit/ui';

type Period = 'day' | 'week' | 'month';

const PERIODS: readonly Option<Period>[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const STEPS: Readonly<Record<Period, string>> = {
  day: '6,204 steps today',
  week: '48,310 steps this week',
  month: '201,775 steps in May',
};

const SegmentsExample: FC = () => {
  const [period, setPeriod] = useState<Period>('week');

  return (
    <View style={styles.page}>
      <Segments label="Period" options={PERIODS} value={period} onChange={setPeriod} />
      <Text variant="heading">{STEPS[period]}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 16 },
});

export { SegmentsExample };
