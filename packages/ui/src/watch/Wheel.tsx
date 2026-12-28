import { memo, useEffect, useRef, type FC, type RefObject } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type HostInstance,
  type ScrollViewInstance,
} from 'react-native';

import {
  focusMark,
  Pressable,
  ScrollView,
  SLIDER_ACTIONS,
  useArrows,
  useFirstFocus,
  useStableHandler,
  type PressableProps,
} from '../base';
import { useTheme } from '../theme';
import { CrownFocus } from './CrownFocus';
import { isWatch } from './isWatch';
import { WatchText } from './WatchText';

interface WheelProps {
  readonly label: string;
  /** The chosen one as it is read aloud. */
  readonly spoken: string;
  /** One for each number, from 0 on. The same list between renders. */
  readonly texts: readonly string[];
  readonly value: number;
  readonly onChange: (value: number) => void;
  /** Whether the crown turns this one. */
  readonly isActive: boolean;
  readonly onActivate: () => void;
  /** Gets the focus of a remote. */
  readonly node: RefObject<HostInstance | null>;
  /** For the button of a remote, whose arrows turn the wheel and cannot leave it. */
  readonly onNext: () => void;
}

interface WheelNumberProps {
  readonly index: number;
  readonly text: string;
  readonly isChosen: boolean;
  readonly onPick: (index: number) => void;
}

const STEP: number = 44;
/** The crown sends no event when it stops, so the wheel settles after this long without one. */
const SETTLED: number = 150;

const KEYS: ReadonlyMap<string, number> = new Map<string, number>([
  ['ArrowUp', 1],
  ['ArrowDown', -1],
]);

const WheelNumber: FC<WheelNumberProps> = ({ index, text, isChosen, onPick }) => (
  <Pressable
    tabIndex={-1}
    accessible={!Platform.isTV}
    focusable={!Platform.isTV}
    onPress={() => onPick(index)}
    style={styles.number}
  >
    <WatchText
      weight={isChosen ? 'semibold' : 'regular'}
      color={isChosen ? 'ink' : 'muted'}
      maxFontSizeMultiplier={1}
      style={isChosen ? styles.chosen : styles.other}
    >
      {text}
    </WatchText>
  </Pressable>
);

const MemoWheelNumber = memo(WheelNumber);

/** Numbers to turn with the crown, a finger, a press on the next one or the arrow keys. */
const Wheel: FC<WheelProps> = ({
  label,
  spoken,
  texts,
  value,
  onChange,
  isActive,
  onActivate,
  node,
  onNext,
}) => {
  const { colors, corners } = useTheme();
  const list = useRef<ScrollViewInstance>(null);
  const offset = useRef<number>(0);
  const settling = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isTouched = useRef<boolean>(false);
  const last = texts.length - 1;

  useEffect(() => {
    if (Math.round(offset.current / STEP) === value) return;
    list.current?.scrollTo({ y: value * STEP, animated: false });
  }, [value]);

  useEffect(() => (): void => clearTimeout(settling.current), []);

  const settle = (): void => {
    clearTimeout(settling.current);
    settling.current = setTimeout(() => {
      const y = Math.round(offset.current / STEP) * STEP;
      if (!isTouched.current && Math.abs(y - offset.current) > 1) {
        list.current?.scrollTo({ y, animated: false });
      }
    }, SETTLED);
  };

  const follow = (y: number): void => {
    offset.current = y;
    const next = Math.min(last, Math.max(0, Math.round(y / STEP)));
    if (next !== value) onChange(next);
    settle();
  };

  const pick = useStableHandler((index: number): void => {
    onActivate();
    onChange(index);
  });

  const moveBy = (steps: number): void => pick(Math.min(last, Math.max(0, value + steps)));

  const { keyProps } = useArrows((key) => {
    const steps = KEYS.get(key);
    if (steps === undefined) return false;
    // Down is where the larger numbers are.
    moveBy(-steps);
    return true;
  }, 'column');
  useFirstFocus(node, isActive);

  const remoteProps: PressableProps = {
    ...keyProps,
    onFocus: (event) => {
      keyProps.onFocus?.(event);
      onActivate();
    },
    onPress: onNext,
  };
  const Box = Platform.isTV ? Pressable : View;

  return (
    <Box
      {...(Platform.isTV ? remoteProps : focusMark)}
      ref={node}
      accessible
      role="slider"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={last}
      aria-valuenow={value}
      aria-valuetext={spoken}
      tabIndex={0}
      accessibilityActions={SLIDER_ACTIONS}
      onAccessibilityAction={({ nativeEvent }) =>
        moveBy(nativeEvent.actionName === 'increment' ? 1 : -1)
      }
      onKeyDown={(event) => {
        const steps = KEYS.get(event.nativeEvent.key);
        if (steps === undefined) return;
        event.preventDefault();
        moveBy(steps);
      }}
      style={styles.wheel}
    >
      <View
        style={[
          styles.window,
          {
            borderRadius: corners.outer,
            backgroundColor: isActive ? colors.tint : colors.surface,
          },
        ]}
      />
      <ScrollView
        ref={list}
        nestedScrollEnabled
        // Keeps the crown here at the first and the last number.
        overScrollMode="always"
        scrollsChildToFocus={false}
        showsVerticalScrollIndicator={false}
        snapToInterval={STEP}
        decelerationRate="fast"
        scrollEventThrottle={16}
        contentOffset={{ x: 0, y: value * STEP }}
        onTouchStart={() => {
          isTouched.current = true;
        }}
        onTouchEnd={() => {
          isTouched.current = false;
          settle();
        }}
        onTouchCancel={() => {
          isTouched.current = false;
        }}
        onScrollBeginDrag={onActivate}
        onScrollEndDrag={() => {
          isTouched.current = false;
          settle();
        }}
        onScroll={({ nativeEvent }) => follow(nativeEvent.contentOffset.y)}
        contentContainerStyle={styles.numbers}
      >
        {isWatch && isActive && <CrownFocus />}
        {texts.map((text, index) => (
          <MemoWheelNumber
            key={index}
            index={index}
            text={text}
            isChosen={index === value}
            onPick={pick}
          />
        ))}
      </ScrollView>
    </Box>
  );
};

const styles = StyleSheet.create({
  wheel: { width: 56, height: 3 * STEP },
  window: { position: 'absolute', top: STEP, width: '100%', height: STEP },
  numbers: { paddingVertical: STEP },
  number: { height: STEP, alignItems: 'center', justifyContent: 'center' },
  chosen: { fontSize: 30, lineHeight: 36 },
  other: { fontSize: 20, lineHeight: 26 },
});

export { Wheel, type WheelProps };
