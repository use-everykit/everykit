import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { gapForRing, LeftToRight, numberFormatter } from '../base';
import { snap } from '../choices';
import { Icon } from '../icons';
import { type Playback } from '../media';
import { useLabels, useLocale } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { CrownDial } from './CrownDial';
import { EdgeGauge, GAUGE_ROOM } from './EdgeGauge';
import { RoundButton } from './RoundButton';
import { edgeAt, useWatchShape, watchRoom } from './watchShape';
import { WatchText } from './WatchText';

interface WatchPlayerProps
  extends WholeScreenProps, Pick<Playback, 'isPlaying' | 'onPlayingChange'> {
  readonly title: string;
  readonly artist: string;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
  /** From 0 to 1. */
  readonly volume: number;
  /** Runs for the crown and for the two buttons at the bottom. */
  readonly onVolumeChange: (volume: number) => void;
}

const VOLUME = { min: 0, max: 1, step: 0.05 } as const;
const LAST_STEP: number = 20;
const PLAY: number = 54;
/** Small enough to stay clear of the gauge. */
const SKIP: number = 48;
/** As low as they can be to fit into the bottom of a round screen. */
const QUIET_BUTTON: number = 44;
/** Where the tops of its letters are, which have to stay inside the gauge. */
const TITLE_TOP: number = 33;
/** Larger names would push the buttons for the volume off the screen. */
const LARGEST_SCALE: number = 1.1;

const WatchPlayer: FC<WatchPlayerProps> = ({
  title,
  artist,
  isPlaying,
  onPlayingChange,
  onPrevious,
  onNext,
  volume,
  onVolumeChange,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const shape = useWatchShape(round);
  const insideGauge = edgeAt(shape.width - 2 * GAUGE_ROOM, TITLE_TOP - GAUGE_ROOM) + GAUGE_ROOM;
  const inset = shape.isRound ? insideGauge - watchRoom(shape).side : 0;
  const position = Math.round(volume / VOLUME.step);
  const percent = numberFormatter(locale, { style: 'percent' }).format(volume);
  const turnTo = (step: number): void => onVolumeChange(snap(step * VOLUME.step, VOLUME));

  return (
    <BarePage
      onBack={onBack}
      round={round}
      edge={<EdgeGauge share={volume} round={round} />}
      style={styles.player}
    >
      <CrownDial position={position} last={LAST_STEP} onTurn={turnTo} />
      <View>
        <WatchText
          role="heading"
          weight="semibold"
          maxFontSizeMultiplier={LARGEST_SCALE}
          style={[styles.text, { marginHorizontal: inset }]}
        >
          {title}
        </WatchText>
        <WatchText
          variant="small"
          color="muted"
          maxFontSizeMultiplier={LARGEST_SCALE}
          style={[styles.text, { marginHorizontal: inset / 2 }]}
        >
          {artist}
        </WatchText>
      </View>
      <LeftToRight style={styles.buttons}>
        <RoundButton label={labels.previousTrack} diameter={SKIP} onPress={onPrevious}>
          {(color) => <Icon name="skip-back" color={color} />}
        </RoundButton>
        <RoundButton
          label={isPlaying ? labels.pause : labels.play}
          variant="primary"
          diameter={PLAY}
          onPress={() => onPlayingChange(!isPlaying)}
        >
          {(color) => (
            <Icon name={isPlaying ? 'pause' : 'play'} variant="solid" size={28} color={color} />
          )}
        </RoundButton>
        <RoundButton label={labels.next} diameter={SKIP} onPress={onNext}>
          {(color) => <Icon name="skip" color={color} />}
        </RoundButton>
      </LeftToRight>
      <View role="group" aria-label={labels.joined([labels.volume, percent])} style={styles.volume}>
        <RoundButton
          label={labels.joined([labels.volume, labels.decrease])}
          diameter={QUIET_BUTTON}
          disabled={position <= 0}
          onPress={() => turnTo(position - 1)}
        >
          {(color) => <Icon name="minus" size={20} color={color} />}
        </RoundButton>
        <Icon name="volume" size={18} color="muted" />
        <RoundButton
          label={labels.joined([labels.volume, labels.increase])}
          diameter={QUIET_BUTTON}
          disabled={position >= LAST_STEP}
          onPress={() => turnTo(position + 1)}
        >
          {(color) => <Icon name="plus" size={20} color={color} />}
        </RoundButton>
      </View>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  player: { gap: 4, paddingBottom: 0 },
  text: { textAlign: 'center' },
  buttons: { flexDirection: 'row', alignItems: 'center', gap: gapForRing(3) },
  volume: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});

export { WatchPlayer, type WatchPlayerProps };
