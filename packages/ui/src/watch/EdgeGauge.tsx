import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useIsRtl, useTheme } from '../theme';
import { useWatchShape } from './watchShape';

interface EdgeGaugeProps {
  /** From 0 to 1. */
  readonly share: number;
  readonly round: boolean | undefined;
}

const WIDTH: number = 6;
/** From the edge of the screen to the middle of the line. */
const INSET: number = 6;
/** How much of the edge the line takes. */
const GAUGE_ROOM: number = INSET + WIDTH / 2;
/** The gap at the bottom, in radians. */
const GAP: number = 1.5;
const STRAIGHT_TRACK: number = 96;

/** Runs clockwise from the bottom left to the bottom right. */
const arc = (diameter: number, share: number): string => {
  const middle = diameter / 2;
  const radius = middle - INSET;
  const sweep = (2 * Math.PI - GAP) * share;
  const point = (along: number): string => {
    const angle = Math.PI / 2 + GAP / 2 + along;
    return `${middle + radius * Math.cos(angle)} ${middle + radius * Math.sin(angle)}`;
  };
  return `M${point(0)}A${radius} ${radius} 0 ${sweep > Math.PI ? 1 : 0} 1 ${point(sweep)}`;
};

/** Shows along the edge of the watch how far a value is up its scale. */
const EdgeGauge: FC<EdgeGaugeProps> = ({ share, round }) => {
  const { colors } = useTheme();
  const isMirrored = useIsRtl();
  const { width, height, isRound } = useWatchShape(round);

  if (isRound) {
    return (
      <View aria-hidden style={[styles.round, isMirrored && styles.mirrored]}>
        <Svg width={width} height={height} fill="none" strokeWidth={WIDTH} strokeLinecap="round">
          <Path d={arc(width, 1)} stroke={colors.tint} />
          {share > 0 && <Path d={arc(width, share)} stroke={colors.primary} />}
        </Svg>
      </View>
    );
  }
  return (
    <View
      aria-hidden
      style={[styles.track, { top: (height - STRAIGHT_TRACK) / 2, backgroundColor: colors.tint }]}
    >
      <View
        style={[styles.filled, { height: share * STRAIGHT_TRACK, backgroundColor: colors.primary }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  round: { position: 'absolute', top: 0, left: 0, pointerEvents: 'none' },
  mirrored: { transform: [{ scaleX: -1 }] },
  track: {
    position: 'absolute',
    end: INSET - WIDTH / 2,
    width: WIDTH,
    height: STRAIGHT_TRACK,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: WIDTH / 2,
    pointerEvents: 'none',
  },
  filled: { borderRadius: WIDTH / 2 },
});

export { EdgeGauge, GAUGE_ROOM, type EdgeGaugeProps };
