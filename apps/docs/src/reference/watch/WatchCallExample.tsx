import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchCall, WatchFrame, WatchScreen } from '@everykit/ui';

const WatchCallExample: FC = () => {
  const [answeredAt, setAnsweredAt] = useState<number>();
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isOver, setIsOver] = useState<boolean>(false);

  const hangUp = (): void => {
    setAnsweredAt(undefined);
    setIsMuted(false);
    setIsOver(true);
  };

  return (
    <View style={styles.center}>
      <WatchFrame>
        {isOver ? (
          <WatchScreen title="Call ended">
            <WatchButton icon="phone-in" onPress={() => setIsOver(false)}>
              Ring again
            </WatchButton>
          </WatchScreen>
        ) : (
          <WatchCall
            name="Tomasz"
            detail="Mobile"
            answeredAt={answeredAt}
            onAnswer={() => setAnsweredAt(Date.now())}
            onHangUp={hangUp}
            isMuted={isMuted}
            onMutedChange={setIsMuted}
          />
        )}
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchCallExample };
