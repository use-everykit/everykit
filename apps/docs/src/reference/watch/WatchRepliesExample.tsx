import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchMessage, WatchReplies, WatchScreen } from '@everykit/ui';

const REPLIES: readonly string[] = ['On my way', 'Ten more minutes', 'Start without me'];

const WatchRepliesExample: FC = () => {
  const [sent, setSent] = useState<string>();

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Leyla">
          <WatchReplies
            replies={REPLIES}
            onReply={setSent}
            onSpeak={() => setSent('Voice message')}
          />
        </WatchScreen>
        <WatchMessage
          open={sent !== undefined}
          variant="done"
          icon="send"
          title="Sent"
          detail={sent ?? ''}
          onClose={() => setSent(undefined)}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchRepliesExample };
