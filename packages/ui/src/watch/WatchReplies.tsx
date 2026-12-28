import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useStableHandler } from '../base';
import { useLabels } from '../theme';
import { WatchButton } from './WatchButton';
import { WatchList } from './WatchList';
import { WatchRow } from './WatchRow';

interface WatchRepliesProps {
  /** Whole answers, such as "On my way". */
  readonly replies: readonly string[];
  readonly onReply: (reply: string) => void;
  /** Puts a button above them to say something else. */
  readonly onSpeak?: () => void;
}

interface ReplyProps {
  readonly reply: string;
  readonly onReply: (reply: string) => void;
}

const Reply: FC<ReplyProps> = ({ reply, onReply }) => (
  <WatchRow title={reply} onPress={() => onReply(reply)} />
);

/** Answers to a message that need no typing. */
const WatchReplies: FC<WatchRepliesProps> = ({ replies, onReply, onSpeak }) => {
  const labels = useLabels();
  const send = useStableHandler(onReply);

  return (
    <View style={styles.replies}>
      {onSpeak !== undefined && (
        <WatchButton icon="mic" onPress={onSpeak}>
          {labels.speak}
        </WatchButton>
      )}
      <WatchList>
        {replies.map((reply) => (
          <Reply key={reply} reply={reply} onReply={send} />
        ))}
      </WatchList>
    </View>
  );
};

const styles = StyleSheet.create({
  replies: { gap: 8 },
});

export { WatchReplies, type WatchRepliesProps };
