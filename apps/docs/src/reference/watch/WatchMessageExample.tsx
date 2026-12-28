import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchFrame, WatchList, WatchMessage, WatchScreen } from '@everykit/ui';

type Shown = 'sent' | 'offline';

const WatchMessageExample: FC = () => {
  const [shown, setShown] = useState<Shown>();
  const close = (): void => setShown(undefined);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Share place">
          <WatchList>
            <WatchButton icon="pin" onPress={() => setShown('sent')}>
              Send to Mina
            </WatchButton>
            <WatchButton variant="secondary" onPress={() => setShown('offline')}>
              Send offline
            </WatchButton>
          </WatchList>
        </WatchScreen>
        <WatchMessage open={shown === 'sent'} variant="done" title="Sent" onClose={close} />
        <WatchMessage
          open={shown === 'offline'}
          variant="failed"
          title="Not sent"
          detail="No connection"
          onRetry={() => setShown('sent')}
          onClose={close}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchMessageExample };
