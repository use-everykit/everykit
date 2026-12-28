import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';

import { Ring } from '../charts';
import { BarePage } from './BarePage';
import { useWatchShape } from './watchShape';

interface WatchDialProps {
  readonly onBack: (() => void) | undefined;
  readonly round: boolean | undefined;
  /** How much of the ring is filled, from 0 to 1. */
  readonly share: number;
  readonly children: ReactNode;
}

const THICKNESS: number = 8;
/** Some watches lose a little at the edge of the screen. */
const INSET: number = 2;

/** A page with a ring along the edge of the screen, and everything else in the middle of it. */
const WatchDial: FC<WatchDialProps> = ({ onBack, round, share, children }) => {
  const { width, height } = useWatchShape(round);
  const side = Math.min(width, height);

  const ring = (
    <View aria-hidden style={styles.ring}>
      <Svg width={side} height={side}>
        <Ring
          center={side / 2}
          radius={(side - THICKNESS) / 2 - INSET}
          thickness={THICKNESS}
          share={share}
          color="primary"
          track="tint"
        />
      </Svg>
    </View>
  );

  return (
    <BarePage onBack={onBack} round={round} edge={ring} style={styles.content}>
      {children}
    </BarePage>
  );
};

const styles = StyleSheet.create({
  content: { paddingHorizontal: 28 },
  ring: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
});

export { WatchDial, type WatchDialProps };
