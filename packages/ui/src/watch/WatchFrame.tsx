import { useMemo, useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';
import { CoveredContext, type Covered } from './covered';
import { FramedWatchContext } from './watchShape';

interface WatchFrameProps {
  /** In points. The smallest round watch is 192, the largest about 240. */
  readonly size?: number;
  readonly round?: boolean;
  /** A `WatchScreen`, with a dialog or a message beside it. */
  readonly children: ReactNode;
}

const EDGE: number = 8;
const SQUARE_CORNER: number = 40;

/** A watch on a phone or a web page, for the app that goes with the one on the wrist. */
const WatchFrame: FC<WatchFrameProps> = ({ size = 192, round = true, children }) => {
  const { colors } = useTheme();
  const [isCovered, setIsCovered] = useState<boolean>(false);
  const covered = useMemo<Covered>(() => ({ isCovered, setIsCovered }), [isCovered]);
  const outside = size + 2 * EDGE;

  return (
    <View
      style={[
        styles.frame,
        {
          width: outside,
          height: outside,
          borderRadius: round ? outside / 2 : SQUARE_CORNER,
          borderColor: colors.line,
        },
      ]}
    >
      <FramedWatchContext value={{ width: size, height: size, isRound: round }}>
        <CoveredContext value={covered}>{children}</CoveredContext>
      </FramedWatchContext>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: { borderWidth: EDGE, overflow: 'hidden', backgroundColor: '#000' },
});

export { WatchFrame, type WatchFrameProps };
