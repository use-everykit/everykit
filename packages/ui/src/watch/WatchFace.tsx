import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { Ring } from '../charts';
import { formatTime, toTime, useMinute, wallClock } from '../dates';
import { useLabels, useLocale, type ColorName } from '../theme';
import { type WholeScreenProps } from './BarePage';
import { clockDigits } from './clockText';
import { DialNumber } from './DialNumber';
import { FaceHands } from './FaceHands';
import { WatchBackdrop } from './WatchBackdrop';
import { useWatchShape } from './watchShape';
import { WatchText } from './WatchText';

interface FaceRing {
  /** Four characters at the most, such as "6.2k". */
  readonly text: string;
  /** The same in full, read aloud by screen readers. */
  readonly label: string;
  /** From 0 to 1. */
  readonly share: number;
}

interface WatchFaceProps extends WholeScreenProps {
  readonly variant?: 'hands' | 'digits';
  /** One or two. */
  readonly rings?: readonly FaceRing[];
  /** A few words, such as "Physio 09:00". */
  readonly line?: string;
  /** A timestamp in milliseconds. Follows the clock of the device when left out. */
  readonly now?: number;
}

const RING: number = 48;
const RING_THICKNESS: number = 6;
/** Between these minutes the long hand would cover a line below the middle. */
const HAND_IS_LOW: readonly [from: number, to: number] = [21, 39];
const RING_COLORS: readonly ColorName[] = ['primary', 'accent'];

const Fact: FC<{ readonly ring: FaceRing; readonly color: ColorName }> = ({
  ring: { text, share },
  color,
}) => (
  <View style={styles.ring}>
    <Svg width={RING} height={RING} style={StyleSheet.absoluteFill}>
      <Ring
        center={RING / 2}
        radius={(RING - RING_THICKNESS) / 2}
        thickness={RING_THICKNESS}
        share={share}
        color={color}
        track="tint"
      />
    </Svg>
    <WatchText variant="small" weight="semibold" maxFontSizeMultiplier={1} style={styles.ringText}>
      {text}
    </WatchText>
  </View>
);

/**
 * A picture of a watch face, for choosing one or as a page of an app. Wear OS draws the face that
 * people wear itself, from a file in its Watch Face Format.
 */
const WatchFace: FC<WatchFaceProps> = ({
  variant = 'hands',
  rings = [],
  line,
  now,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const minute = useMinute();
  const shape = useWatchShape(round);
  const side = Math.min(shape.width, shape.height);
  const shown = now ?? minute;
  const minutes = shown === undefined ? undefined : wallClock(shown).minutes;
  const time = minutes === undefined ? undefined : toTime(minutes);
  const longHand = (minutes ?? 0) % 60;
  const isLineAbove = longHand >= HAND_IS_LOW[0] && longHand <= HAND_IS_LOW[1];
  const lineEdge = shape.height / 2 + side * 0.22;
  const isDigital = variant === 'digits';

  const label = labels.joined(
    [
      time === undefined ? undefined : formatTime(time, locale),
      ...rings.map((ring) => ring.label),
      line,
    ].filter((text) => text !== undefined),
  );
  const facts = rings.map((ring, index) => (
    <Fact key={ring.label} ring={ring} color={RING_COLORS[index] ?? 'primary'} />
  ));
  const words = line !== undefined && (
    <WatchText variant="small" weight="semibold" style={styles.line}>
      {line}
    </WatchText>
  );

  return (
    <WatchBackdrop shape={shape} onBack={onBack}>
      <View accessible role="img" aria-label={label} style={styles.page}>
        {isDigital ? (
          <>
            {words}
            <DialNumber style={styles.digits}>
              {time === undefined ? ' ' : clockDigits(time, locale)}
            </DialNumber>
            <View style={styles.row}>{facts}</View>
          </>
        ) : (
          <>
            <View style={[styles.sides, { width: side * 0.66 }]}>{facts}</View>
            <View style={[styles.words, isLineAbove ? { bottom: lineEdge } : { top: lineEdge }]}>
              {words}
            </View>
            {minutes !== undefined && (
              <View style={styles.hands}>
                <FaceHands side={side} minutes={minutes} />
              </View>
            )}
          </>
        )}
      </View>
    </WatchBackdrop>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  ring: { width: RING, height: RING, alignItems: 'center', justifyContent: 'center' },
  ringText: { fontSize: 13, letterSpacing: -0.3 },
  line: { textAlign: 'center' },
  digits: { fontSize: 58, lineHeight: 64, letterSpacing: -2.5 },
  row: { flexDirection: 'row', gap: 12 },
  sides: { flexDirection: 'row', justifyContent: 'space-between' },
  words: { position: 'absolute', maxWidth: '64%' },
  hands: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { WatchFace, type FaceRing, type WatchFaceProps };
