import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchCalendar, WatchFrame, WatchScreen, type AgendaEvent } from '@everykit/ui';

const TODAY: readonly AgendaEvent[] = [
  { id: 'standup', title: 'Stand-up', from: '09:15', until: '09:30' },
  { id: 'viewing', title: 'Apartment tour', from: '12:40', until: '13:10' },
  { id: 'review', title: 'Budget review', from: '15:00', until: '16:00' },
  { id: 'dinner', title: 'Dinner with Omar', from: '19:30', until: '21:30' },
];

const WatchCalendarExample: FC = () => (
  <View style={styles.center}>
    <WatchFrame>
      <WatchScreen title="Today">
        <WatchCalendar now="11:55" events={TODAY} />
      </WatchScreen>
    </WatchFrame>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchCalendarExample };
