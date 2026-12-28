import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { formatTime, toTime, useMinute, wallClock } from '../dates';
import { useFontScale, useLocale } from '../theme';
import { WatchPage } from './WatchPage';
import { edgeAt, useWatchShape, watchRoom } from './watchShape';
import { WatchText } from './WatchText';

interface WatchScreenProps {
  readonly title?: string;
  /** The time above the title. */
  readonly showsTime?: boolean;
  /** A timestamp in milliseconds. Follows the clock of the watch when left out. */
  readonly now?: number;
  /**
   * For a swipe to the right on a page that others lead to. Leave it out on the first page, where
   * the swipe closes the app.
   */
  readonly onBack?: (() => void) | undefined;
  /** Whether the screen is round. One that is as wide as it is high counts as round unless set. */
  readonly round?: boolean;
  readonly children: ReactNode;
}

const HEAD_TOP: number = 9;
const TIME_HEIGHT: number = 18;
/** Without the time above it a title starts lower than the time would, where there is width for it. */
const LONE_TITLE_TOP: number = 20;

const Time: FC<{ readonly now: number | undefined }> = ({ now }) => {
  const locale = useLocale();
  const minute = useMinute();
  const shown = now ?? minute;

  return (
    <WatchText variant="small" weight="semibold" color="primary">
      {shown === undefined ? ' ' : formatTime(toTime(wallClock(shown).minutes), locale)}
    </WatchText>
  );
};

/**
 * A page for the wrist, on black and always in the dark colors. It scrolls with the crown, and what
 * is short enough stands in the middle.
 */
const WatchScreen: FC<WatchScreenProps> = ({
  title,
  showsTime = false,
  now,
  onBack,
  round,
  children,
}) => {
  const shape = useWatchShape(round);
  const fontScale = useFontScale();
  const { side, end } = watchRoom(shape);
  const titleTop = showsTime ? HEAD_TOP + TIME_HEIGHT * fontScale : LONE_TITLE_TOP;

  return (
    <WatchPage
      shape={shape}
      onBack={onBack}
      contentStyle={{ paddingHorizontal: side, paddingBottom: end }}
    >
      <View
        style={[styles.head, { minHeight: end, paddingTop: showsTime ? HEAD_TOP : LONE_TITLE_TOP }]}
      >
        {showsTime && <Time now={now} />}
        {title !== undefined && (
          <WatchText
            role="heading"
            weight="semibold"
            style={[
              styles.title,
              shape.isRound && { marginHorizontal: edgeAt(shape.width, titleTop) - side },
            ]}
          >
            {title}
          </WatchText>
        )}
      </View>
      <View style={styles.body}>{children}</View>
    </WatchPage>
  );
};

const styles = StyleSheet.create({
  head: { alignItems: 'center', paddingBottom: 8 },
  title: { textAlign: 'center' },
  body: { flexGrow: 1, justifyContent: 'center', gap: 8 },
});

export { WatchScreen, type WatchScreenProps };
