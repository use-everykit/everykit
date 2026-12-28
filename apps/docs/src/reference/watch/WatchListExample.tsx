import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchList, WatchRow, WatchScreen } from '@everykit/ui';

interface Lesson {
  readonly id: string;
  readonly title: string;
  readonly time: string;
}

const THURSDAY: readonly Lesson[] = [
  { id: 'spin', title: 'Spinning', time: '18:15' },
  { id: 'yoga', title: 'Yoga', time: '19:30' },
];
const SATURDAY: readonly Lesson[] = [
  { id: 'swim', title: 'Swimming', time: '08:00' },
  { id: 'box', title: 'Boxing', time: '10:45' },
];

const WatchListExample: FC = () => {
  const [booked, setBooked] = useState<string>('yoga');

  const rowOf = ({ id, title, time }: Lesson): ReactNode => (
    <WatchRow
      key={id}
      title={title}
      detail={id === booked ? 'Booked' : 'Places left'}
      value={time}
      onPress={() => setBooked(id)}
    />
  );

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Classes">
          <WatchList title="Thursday">{THURSDAY.map(rowOf)}</WatchList>
          <WatchList title="Saturday">{SATURDAY.map(rowOf)}</WatchList>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchListExample };
