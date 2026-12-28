import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchRow, WatchScreen, WatchTimePicker } from '@everykit/ui';

const WatchTimePickerExample: FC = () => {
  const [time, setTime] = useState<string>('06:40');
  const [isSet, setIsSet] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        {isSet ? (
          <WatchScreen title="Alarm">
            <WatchRow icon="alarm" title="Weekdays" value={time} onPress={() => setIsSet(false)} />
          </WatchScreen>
        ) : (
          <WatchTimePicker
            label="Alarm"
            value={time}
            onChange={setTime}
            onDone={() => setIsSet(true)}
          />
        )}
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchTimePickerExample };
