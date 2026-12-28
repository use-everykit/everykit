import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useStableHandler } from '../base';
import { useLabels, useTheme } from '../theme';
import { Avatar } from './Avatar';
import { chatParts, type ChatMessage } from './chatParts';
import { Message } from './Message';
import { useDayName } from './useDayName';

interface ChatProps {
  /** From the oldest to the newest. */
  readonly messages: readonly ChatMessage[];
  /** The id of the current user. */
  readonly me: string;
  /** Shows who wrote what, for more than two people. */
  readonly group?: boolean;
  /** The id of the first message that is not read yet. */
  readonly unreadFrom?: string | undefined;
  /** An ISO day. With it, recent days read as today and yesterday. */
  readonly today?: string;
  readonly onRetry?: (id: string) => void;
  readonly onReact?: (id: string, reaction: string) => void;
}

interface MarkProps {
  readonly children: string;
  readonly unread?: boolean;
}

interface RowProps {
  readonly message: ChatMessage;
  readonly mine: boolean;
  /** Shows the picture of the author beside the message, and the name above the first one. */
  readonly hasFace: boolean;
  readonly first: boolean;
  readonly last: boolean;
  readonly onRetry: (id: string) => void;
  readonly onReact: (id: string, reaction: string) => void;
}

const Mark: FC<MarkProps> = ({ children, unread = false }) => {
  const { colors } = useTheme();
  const line = {
    height: unread ? 2 : 1,
    backgroundColor: unread ? colors.bad : colors.line,
  };

  return (
    <View style={styles.mark}>
      <View style={[styles.line, line]} />
      <Text
        variant="small"
        weight={unread ? 'semibold' : 'regular'}
        color={unread ? 'bad' : 'muted'}
        style={styles.markText}
      >
        {children}
      </Text>
      <View style={[styles.line, line]} />
    </View>
  );
};

const Row: FC<RowProps> = ({ message, mine, hasFace, first, last, onRetry, onReact }) => {
  const { id, author, text, state, readAt, replyTo, reactions } = message;

  return (
    <Message
      mine={mine}
      maxWidth={hasFace ? '100%' : '82%'}
      author={hasFace && first ? author.name : undefined}
      state={state}
      readAt={readAt}
      replyTo={replyTo}
      reactions={reactions}
      first={first}
      last={last}
      onRetry={() => onRetry(id)}
      onReact={(reaction) => onReact(id, reaction)}
    >
      {text}
    </Message>
  );
};

const MemoRow = memo(Row);

const Chat: FC<ChatProps> = ({
  messages,
  me,
  group = false,
  unreadFrom,
  today,
  onRetry,
  onReact,
}) => {
  const labels = useLabels();
  const dayName = useDayName(today);
  const retry = useStableHandler((id: string): void => onRetry?.(id));
  const react = useStableHandler((id: string, reaction: string): void => onReact?.(id, reaction));

  return (
    <View role="log" style={styles.chat}>
      {chatParts(messages, unreadFrom).map((part) => {
        if (part.type === 'day') return <Mark key={part.day}>{dayName(part.day)}</Mark>;
        if (part.type === 'unread') {
          return (
            <Mark key="unread" unread>
              {labels.newMessages(part.count)}
            </Mark>
          );
        }
        const { author, messages: run } = part;
        const mine = author.id === me;
        const hasFace = group && !mine;
        return (
          <View key={run[0]?.id} style={styles.run}>
            {hasFace && <Avatar {...author} size="small" />}
            <View style={styles.bubbles}>
              {run.map((message, index) => (
                <MemoRow
                  key={message.id}
                  message={message}
                  mine={mine}
                  hasFace={hasFace}
                  first={index === 0}
                  last={index === run.length - 1}
                  onRetry={retry}
                  onReact={react}
                />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  chat: { gap: 12 },
  mark: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, minWidth: 16 },
  markText: { flexShrink: 1, textAlign: 'center' },
  run: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  bubbles: { flex: 1, gap: 2 },
});

export { Chat, type ChatProps };
