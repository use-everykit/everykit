import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useIsRtl, useTheme } from '../theme';
import { type MarkPlace } from './markPlace';
import { type WatchShape } from './watchShape';

interface ScrollMarkProps {
  readonly place: MarkPlace;
  readonly shape: WatchShape;
}

const WIDTH: number = 4;
/** From the edge of the screen to the middle of the line. */
const INSET: number = 5;
/** How much of the edge of a round screen the track takes, in radians. */
const SWEEP: number = 0.62;
const STRAIGHT_TRACK: number = 56;

const arc = (diameter: number, start: number, length: number): string => {
  const middle = diameter / 2;
  const radius = middle - INSET;
  const point = (share: number): string => {
    const angle = (share - 0.5) * SWEEP;
    return `${middle + radius * Math.cos(angle)} ${middle + radius * Math.sin(angle)}`;
  };
  return `M${point(start)}A${radius} ${radius} 0 0 1 ${point(start + length)}`;
};

/** Shows along the edge which part of a page is in view. */
const ScrollMark: FC<ScrollMarkProps> = ({ place: { start, length }, shape }) => {
  const { colors } = useTheme();
  const isMirrored = useIsRtl();
  const { width, height, isRound } = shape;

  if (isRound) {
    return (
      <View aria-hidden style={[styles.round, isMirrored && styles.mirrored]}>
        <Svg width={width} height={height} fill="none" strokeWidth={WIDTH} strokeLinecap="round">
          <Path d={arc(width, 0, 1)} stroke={colors.tint} />
          <Path d={arc(width, start, length)} stroke={colors.ink} />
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
        style={[
          styles.mark,
          {
            top: start * STRAIGHT_TRACK,
            height: length * STRAIGHT_TRACK,
            backgroundColor: colors.ink,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  round: { position: 'absolute', top: 0, left: 0, pointerEvents: 'none' },
  mirrored: { transform: [{ scaleX: -1 }] },
  track: {
    position: 'absolute',
    end: INSET - WIDTH,
    width: WIDTH,
    height: STRAIGHT_TRACK,
    borderRadius: WIDTH / 2,
    pointerEvents: 'none',
  },
  mark: { position: 'absolute', width: WIDTH, borderRadius: WIDTH / 2 },
});

export { ScrollMark, type ScrollMarkProps };
