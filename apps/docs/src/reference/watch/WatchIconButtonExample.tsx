import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchIconButton, WatchScreen, WatchText } from '@everykit/ui';

const WatchIconButtonExample: FC = () => {
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [count, setCount] = useState<number>(3);

  const press = (): void => {
    if (isRecording) setCount(count + 1);
    setIsRecording(!isRecording);
  };

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Voice memo">
          <View style={styles.memo}>
            <WatchIconButton
              size="large"
              variant={isRecording ? 'danger' : 'primary'}
              icon={isRecording ? 'stop' : 'mic'}
              label={isRecording ? 'Stop' : 'Record'}
              onPress={press}
            />
            <WatchText variant="small" color="muted">
              {isRecording ? 'Recording' : `${count} memos`}
            </WatchText>
          </View>
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  memo: { alignItems: 'center', gap: 8 },
});

export { WatchIconButtonExample };
