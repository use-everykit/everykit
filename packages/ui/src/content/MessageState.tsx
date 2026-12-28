import { type FC } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { RING_ROOM, Text } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels } from '../theme';
import { Tappable } from './Tappable';

type DeliveryState = 'sending' | 'sent' | 'read' | 'failed';

interface MessageStateProps {
  readonly state: DeliveryState;
  readonly readAt: string | undefined;
  readonly onRetry: (() => void) | undefined;
  readonly style: StyleProp<ViewStyle>;
}

const ICONS: Readonly<Record<DeliveryState, IconName>> = {
  sending: 'clock',
  sent: 'check',
  read: 'check-all',
  failed: 'refresh',
};

const MessageState: FC<MessageStateProps> = ({ state, readAt, onRetry, style }) => {
  const labels = useLabels();
  const words: Readonly<Record<DeliveryState, string>> = {
    sending: labels.sending,
    sent: labels.sent,
    read: readAt === undefined ? labels.read : `${labels.read} ${readAt}`,
    failed: labels.notSent,
  };
  const isFailed = state === 'failed';
  const color = isFailed ? 'bad' : 'ink';
  const content = (
    <>
      <Icon name={ICONS[state]} size={19} color={color} />
      <Text
        variant="small"
        weight={isFailed ? 'semibold' : 'regular'}
        color={color}
        style={styles.words}
      >
        {words[state]}
      </Text>
    </>
  );

  if (!isFailed) return <View style={[styles.state, style]}>{content}</View>;

  return (
    <Tappable onPress={onRetry} style={[styles.state, styles.retry, style]}>
      {content}
    </Tappable>
  );
};

const styles = StyleSheet.create({
  state: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  retry: { ...RING_ROOM, minHeight: 44 },
  words: { flexShrink: 1 },
});

export { MessageState, type DeliveryState };
