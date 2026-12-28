import { memo, type FC } from 'react';
import { StyleSheet, View, type DimensionValue, type ViewStyle } from 'react-native';

import { Text } from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';
import { MessageReactions, type MessageReaction } from './MessageReactions';
import { MessageState, type DeliveryState } from './MessageState';

interface Quote {
  readonly author: string;
  readonly text: string;
}

interface MessageProps {
  readonly children: string;
  /** Sent by the current user. */
  readonly mine?: boolean;
  /** Shown above the text, for a chat with more than two people. */
  readonly author?: string | undefined;
  /** The message this one answers. */
  readonly replyTo?: Quote | undefined;
  readonly state?: DeliveryState | undefined;
  /** A time such as 14:02, for a message that was read. */
  readonly readAt?: string | undefined;
  readonly onRetry?: (() => void) | undefined;
  readonly reactions?: readonly MessageReaction[] | undefined;
  readonly onReact?: ((id: string) => void) | undefined;
  /** Whether it starts and ends a run of messages by one person. They join in between. */
  readonly first?: boolean;
  readonly last?: boolean;
  readonly maxWidth?: DimensionValue;
}

interface BubbleLook {
  readonly background: ColorName;
  readonly foreground: ColorName;
}

const bubbleLook = (mine: boolean, state: DeliveryState | undefined): BubbleLook => {
  if (state === 'failed') return { background: 'badTint', foreground: 'bad' };
  if (state === 'sending') return { background: 'tint', foreground: 'onTint' };
  return mine
    ? { background: 'primary', foreground: 'onPrimary' }
    : { background: 'surface', foreground: 'ink' };
};

const Message: FC<MessageProps> = ({
  children,
  mine = false,
  author,
  replyTo,
  state,
  readAt,
  onRetry,
  reactions = [],
  onReact,
  first = true,
  last = true,
  maxWidth = '82%',
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const { background, foreground } = bubbleLook(mine, state);
  const side = mine ? styles.mine : styles.theirs;

  /** Round, but for the corners on the side of the sender that touch another bubble. */
  const bubbleCorners = (joinsAbove: boolean, joinsBelow: boolean): ViewStyle => {
    const above = joinsAbove ? corners.joined : corners.outer;
    const below = joinsBelow ? corners.joined : corners.outer;
    return {
      borderTopStartRadius: mine ? corners.outer : above,
      borderBottomStartRadius: mine ? corners.outer : below,
      borderTopEndRadius: mine ? above : corners.outer,
      borderBottomEndRadius: mine ? below : corners.outer,
    };
  };

  return (
    <View role="group" aria-label={mine ? labels.you : author} style={styles.message}>
      {replyTo !== undefined && (
        <View
          style={[
            styles.bubble,
            side,
            { maxWidth },
            bubbleCorners(!first, true),
            { backgroundColor: colors.tint },
          ]}
        >
          <Text variant="label" color="onTint">
            {replyTo.author}
          </Text>
          <Text variant="label" weight="regular" color="onTint">
            {replyTo.text}
          </Text>
        </View>
      )}
      <View
        style={[
          styles.bubble,
          side,
          { maxWidth },
          bubbleCorners(!first || replyTo !== undefined, !last),
          { backgroundColor: colors[background] },
        ]}
      >
        {author !== undefined && (
          <Text variant="small" weight="semibold" color={foreground}>
            {author}
          </Text>
        )}
        <Text color={foreground}>{children}</Text>
      </View>
      {reactions.length > 0 && (
        <MessageReactions reactions={reactions} onReact={onReact} style={[styles.below, side]} />
      )}
      {state !== undefined && (
        <MessageState
          state={state}
          readAt={readAt}
          onRetry={onRetry}
          style={[styles.below, side]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  message: { gap: 2 },
  bubble: { paddingHorizontal: 16, paddingVertical: 11 },
  mine: { alignSelf: 'flex-end' },
  theirs: { alignSelf: 'flex-start' },
  below: { marginTop: 4 },
});

const MemoMessage = memo(Message);

export { MemoMessage as Message, type MessageProps, type Quote };
