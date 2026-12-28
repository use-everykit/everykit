import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Segments, Stats, type Stat } from '@everykit/ui';

type Period = 'week' | 'year';

const RUNS: Readonly<Record<Period, readonly Stat[]>> = {
  week: [
    { value: '18.4', label: 'km' },
    { value: '3', label: 'runs' },
    { value: '5:42', label: 'min per km' },
  ],
  year: [
    { value: '612', label: 'km' },
    { value: '94', label: 'runs' },
    { value: '5:51', label: 'min per km' },
  ],
};

const StatsExample: FC = () => {
  const [period, setPeriod] = useState<Period>('week');

  return (
    <View style={styles.all}>
      <Segments
        label="Period"
        options={[
          { value: 'week', label: 'This week' },
          { value: 'year', label: 'This year' },
        ]}
        value={period}
        onChange={setPeriod}
      />
      <Stats items={RUNS[period]} />
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 12 },
});

export { StatsExample };
