import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchMedicine, WatchMessage, WatchScreen } from '@everykit/ui';

const WatchMedicineExample: FC = () => {
  const [answer, setAnswer] = useState<string>();

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen>
          <WatchMedicine
            title="Two drops"
            detail="Left eye"
            icon="drop"
            time="20:30"
            later={15}
            onTaken={() => setAnswer('Next dose at 08:30')}
            onLater={() => setAnswer('Reminder at 20:45')}
          />
        </WatchScreen>
        <WatchMessage
          open={answer !== undefined}
          variant="done"
          title={answer ?? ''}
          onClose={() => setAnswer(undefined)}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchMedicineExample };
