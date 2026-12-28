import { memo, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { RING_ROOM, Text, useStableHandler } from '../base';
import { TextField } from '../fields';
import { useLabels, useTheme } from '../theme';

interface ThreadComment {
  readonly id: string;
  readonly author: string;
  /** Such as "2 h". */
  readonly when: string;
  readonly text: string;
  readonly replies?: readonly ThreadComment[];
}

interface CommentThreadProps {
  readonly comments: readonly ThreadComment[];
  /** Replies deeper than this stay in line with the ones above them. */
  readonly maxDepth?: number;
  readonly onReply: (id: string, text: string) => void;
}

interface CommentProps {
  readonly comment: ThreadComment;
  readonly depth: number;
  readonly maxDepth: number;
  readonly onReply: (id: string, text: string) => void;
}

interface AnswerProps {
  readonly author: string;
  readonly onSend: (text: string) => void;
}

const Answer: FC<AnswerProps> = ({ author, onSend }) => {
  const labels = useLabels();
  const [text, setText] = useState<string>('');
  const isEmpty = text.trim() === '';
  const send = (): void => {
    if (!isEmpty) onSend(text.trim());
  };

  return (
    <TextField
      label={labels.replyTo(author)}
      value={text}
      onChange={setText}
      autoFocus
      returnKeyType="send"
      onSubmitEditing={send}
      trailing={
        <IconButton
          icon="send"
          label={labels.send}
          size="small"
          variant="plain"
          disabled={isEmpty}
          onPress={send}
        />
      }
    />
  );
};

const Comment: FC<CommentProps> = ({ comment, depth, maxDepth, onReply }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const [isAnswering, setIsAnswering] = useState<boolean>(false);
  const { id, author, when, text, replies = [] } = comment;

  return (
    <View style={styles.comment}>
      <View style={styles.header}>
        <Text weight="semibold">{author}</Text>
        <Text variant="small" color="muted">
          {when}
        </Text>
      </View>
      <Text>{text}</Text>
      <Button
        size="small"
        variant="plain"
        aria-label={isAnswering ? labels.cancel : labels.replyTo(author)}
        onPress={() => setIsAnswering(!isAnswering)}
        style={styles.reply}
      >
        {isAnswering ? labels.cancel : labels.reply}
      </Button>
      {isAnswering && (
        <Answer
          author={author}
          onSend={(answer) => {
            setIsAnswering(false);
            onReply(id, answer);
          }}
        />
      )}
      {replies.length > 0 && (
        <View
          style={[
            styles.replies,
            depth < maxDepth && [styles.indented, { borderColor: colors.tint }],
          ]}
        >
          {replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              maxDepth={maxDepth}
              onReply={onReply}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const MemoComment = memo(Comment);

const CommentThread: FC<CommentThreadProps> = ({ comments, maxDepth = 3, onReply }) => {
  const reply = useStableHandler(onReply);

  return (
    <View style={styles.thread}>
      {comments.map((comment) => (
        <MemoComment
          key={comment.id}
          comment={comment}
          depth={1}
          maxDepth={maxDepth}
          onReply={reply}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  thread: { gap: 14 },
  comment: { gap: 2 },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 10 },
  reply: {
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
    minWidth: 44,
    minHeight: 44,
    ...RING_ROOM,
  },
  replies: { gap: 10, marginTop: 6 },
  indented: { borderStartWidth: 3, paddingStart: 16 },
});

export { CommentThread, type CommentThreadProps, type ThreadComment };
