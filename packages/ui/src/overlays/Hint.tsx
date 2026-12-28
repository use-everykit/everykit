import { useCallback, useEffect, useRef, useState, type FC, type ReactNode } from 'react';
import {
  Platform,
  Pressable as PlainPressable,
  StyleSheet,
  View,
  type HostInstance,
} from 'react-native';

import { listenToRemote, Popup, Pressable, Text, usePlaceStyle } from '../base';
import { useFontScale, useTheme } from '../theme';

interface HintProps {
  readonly text: string;
  /** What the hint is about, for screen readers. */
  readonly label: string;
  /** What to press, such as an `info` icon. */
  readonly children: ReactNode;
}

interface RemoteBubbleProps extends Pick<HintProps, 'text'> {
  readonly onClose: () => void;
}

const USUAL_HEIGHT: number = 60;
/** Around the icon, to make it easier to press. */
const PADDING: number = 10;

const Bubble: FC<Pick<HintProps, 'text'>> = ({ text }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      role="tooltip"
      tabIndex={0}
      style={[styles.bubble, place, { backgroundColor: colors.ink }]}
    >
      <Text variant="label" weight="regular" color="canvas">
        {text}
      </Text>
    </View>
  );
};

/** With a remote there is nothing to press beside it, so every button closes it. */
const RemoteBubble: FC<RemoteBubbleProps> = ({ text, onClose }) => {
  useEffect(
    () =>
      listenToRemote(({ eventType }) => {
        if (/(up|down|left|right)$/i.test(eventType)) onClose();
      }),
    [onClose],
  );

  return (
    <PlainPressable role="button" hasTVPreferredFocus onPress={onClose}>
      <Bubble text={text} />
    </PlainPressable>
  );
};

/** A few words of help behind an icon. */
const Hint: FC<HintProps> = ({ text, label, children }) => {
  const anchor = useRef<HostInstance>(null);
  const fontScale = useFontScale();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const close = useCallback<() => void>(() => setIsOpen(false), []);

  return (
    <>
      <Pressable
        role="button"
        aria-label={label}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(true)}
        style={styles.trigger}
      >
        <View ref={anchor} collapsable={false}>
          {children}
        </View>
      </Pressable>
      <Popup open={isOpen} onClose={close} anchorRef={anchor} height={USUAL_HEIGHT * fontScale}>
        {Platform.isTV ? <RemoteBubble text={text} onClose={close} /> : <Bubble text={text} />}
      </Popup>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    margin: -PADDING,
    padding: PADDING,
  },
  bubble: {
    maxWidth: 320,
    outlineStyle: 'solid',
    outlineWidth: 0,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
});

export { Hint, type HintProps };
