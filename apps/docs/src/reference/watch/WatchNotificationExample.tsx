import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchNotification } from '@everykit/ui';

const WatchNotificationExample: FC = () => {
  const [answer, setAnswer] = useState<string>();

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchNotification
          icon="calendar"
          time="16:20"
          title="Swap Friday?"
          detail={answer ?? 'Ines, late shift'}
          actions={[
            { label: 'Accept', icon: 'check', onPress: () => setAnswer('You work on Friday') },
            { label: 'Decline', onPress: () => setAnswer('Ines was told') },
          ]}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchNotificationExample };
