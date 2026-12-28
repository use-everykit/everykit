import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '../icons';
import { formatSeconds } from '../media';
import { useLabels, useLocale } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { RoundButton } from './RoundButton';
import { usePassed } from './usePassed';
import { WatchText } from './WatchText';

interface WatchCallProps extends WholeScreenProps {
  readonly name: string;
  /** While it rings, such as "Mobile". */
  readonly detail: string;
  /** A timestamp in milliseconds. Missing while it still rings. */
  readonly answeredAt?: number | undefined;
  readonly onAnswer: () => void;
  /** Declines a call that rings and ends one that is under way. */
  readonly onHangUp: () => void;
  readonly isMuted: boolean;
  readonly onMutedChange: (isMuted: boolean) => void;
}

const LARGE: number = 72;

const Duration: FC<{ readonly since: number }> = ({ since }) => {
  const locale = useLocale();
  const seconds = usePassed({ passed: 0, startedAt: since });

  return (
    <WatchText role="timer" color="muted">
      {formatSeconds(seconds, locale)}
    </WatchText>
  );
};

/** Somebody who rings, and then the call itself. */
const WatchCall: FC<WatchCallProps> = ({
  name,
  detail,
  answeredAt,
  onAnswer,
  onHangUp,
  isMuted,
  onMutedChange,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const isRinging = answeredAt === undefined;

  return (
    <BarePage onBack={onBack} round={round} style={styles.call}>
      <View style={styles.names}>
        <WatchText variant="title" role="heading" style={styles.text}>
          {name}
        </WatchText>
        {isRinging ? (
          <WatchText color="muted" style={styles.text}>
            {detail}
          </WatchText>
        ) : (
          <Duration since={answeredAt} />
        )}
      </View>
      <View style={styles.buttons}>
        <RoundButton
          label={isRinging ? labels.declineCall : labels.hangUp}
          variant="danger"
          diameter={LARGE}
          onPress={onHangUp}
        >
          {(color) => (
            <View style={styles.down}>
              <Icon name="phone" variant="solid" size={32} color={color} />
            </View>
          )}
        </RoundButton>
        {isRinging ? (
          <RoundButton
            label={labels.answerCall}
            variant="primary"
            diameter={LARGE}
            onPress={onAnswer}
          >
            {(color) => <Icon name="phone" variant="solid" size={32} color={color} />}
          </RoundButton>
        ) : (
          <RoundButton
            label={isMuted ? labels.unmute : labels.mute}
            variant={isMuted ? 'primary' : 'secondary'}
            diameter={LARGE}
            onPress={() => onMutedChange(!isMuted)}
          >
            {(color) => <Icon name="mic" size={30} color={color} crossedOut={isMuted} />}
          </RoundButton>
        )}
      </View>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  call: { gap: 10 },
  names: { alignItems: 'center', paddingHorizontal: 16 },
  text: { textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 10 },
  // The receiver lies on the hook.
  down: { transform: [{ rotate: '135deg' }] },
});

export { WatchCall, type WatchCallProps };
