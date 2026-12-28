import { useContext, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Overlay } from '../base';
import { FramedOverlay } from './FramedOverlay';
import { WatchPage } from './WatchPage';
import { edgeAt, FramedWatchContext, useWatchShape } from './watchShape';

interface WatchOverlayProps {
  readonly open: boolean;
  /** Runs for the back button and for a swipe to the right. */
  readonly onClose: () => void;
  /** Read aloud when it opens. */
  readonly label: string;
  readonly round: boolean | undefined;
  /** Above the content. An icon is narrow enough to begin higher than text. */
  readonly top?: number;
  /** Drawn along the edge in place of the scroll mark. */
  readonly edge?: ReactNode;
  readonly children: ReactNode;
}

const TEXT_TOP: number = 26;
const BOTTOM: number = 12;

/** Fills the watch, with everything in the middle. */
const WatchOverlay: FC<WatchOverlayProps> = ({
  open,
  onClose,
  label,
  round,
  top = TEXT_TOP,
  edge,
  children,
}) => {
  const isFramed = useContext(FramedWatchContext) !== null;
  const shape = useWatchShape(round);

  const page = (
    <WatchPage
      shape={shape}
      onBack={onClose}
      edge={edge}
      contentStyle={[
        styles.content,
        { paddingTop: top, paddingHorizontal: shape.isRound ? edgeAt(shape.width, TEXT_TOP) : 12 },
      ]}
    >
      {children}
    </WatchPage>
  );

  if (isFramed) {
    return open && <FramedOverlay label={label}>{page}</FramedOverlay>;
  }
  return (
    <Overlay open={open} onClose={onClose} label={label}>
      <View style={{ width: shape.width, height: shape.height }}>{page}</View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingBottom: BOTTOM,
  },
});

export { WatchOverlay, type WatchOverlayProps };
