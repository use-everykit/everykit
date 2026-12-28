import { memo, useRef, type FC } from 'react';
import { StyleSheet, View, type GestureResponderEvent, type HostInstance } from 'react-native';

import { SLIDER_ACTIONS, Text, useArrows, useScrollHold } from '../base';
import { useLabels, useTheme } from '../theme';

interface LetterStripProps {
  readonly letters: readonly string[];
  readonly value: string | undefined;
  readonly onChange: (letter: string) => void;
}

interface LetterProps {
  readonly letter: string;
  readonly isCurrent: boolean;
}

const STEPS: Readonly<Partial<Record<string, number>>> = {
  ArrowDown: 1,
  ArrowUp: -1,
  increment: 1,
  decrement: -1,
};

const Letter: FC<LetterProps> = ({ letter, isCurrent }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.letter, isCurrent && { backgroundColor: colors.primary }]}>
      <Text
        weight={isCurrent ? 'semibold' : 'regular'}
        color={isCurrent ? 'onPrimary' : 'ink'}
        allowFontScaling={false}
        style={styles.text}
      >
        {letter}
      </Text>
    </View>
  );
};

const MemoLetter = memo(Letter);

/** Slide along it or tap a letter. */
const LetterStrip: FC<LetterStripProps> = ({ letters, value, onChange }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { hold, release } = useScrollHold();
  const strip = useRef<HostInstance>(null);
  const area = useRef<{ top: number; height: number }>({ top: 0, height: 1 });
  const at = Math.max(
    0,
    letters.findIndex((letter) => letter === value),
  );

  const go = (index: number): void => {
    const letter = letters[Math.max(0, Math.min(letters.length - 1, index))];
    if (letter !== undefined && letter !== value) onChange(letter);
  };

  const goTo = ({ nativeEvent: { pageY } }: GestureResponderEvent): void => {
    const { top, height } = area.current;
    go(Math.floor(((pageY - top) / height) * letters.length));
  };

  const goBy = (name: string): boolean => {
    const step = STEPS[name];
    if (step !== undefined) go(at + step);
    return step !== undefined;
  };
  const { keyProps, ring } = useArrows(goBy, 'column');

  return (
    <View
      {...keyProps}
      ref={strip}
      accessible
      role="slider"
      aria-label={labels.jumpToLetter}
      aria-orientation="vertical"
      aria-valuemin={1}
      aria-valuemax={letters.length}
      aria-valuenow={at + 1}
      aria-valuetext={letters[at]}
      tabIndex={0}
      accessibilityActions={SLIDER_ACTIONS}
      onAccessibilityAction={({ nativeEvent }) => goBy(nativeEvent.actionName)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(event) => {
        event.persist();
        hold();
        strip.current?.measure((_x, _y, _width, height, _pageX, top) => {
          area.current = { top, height };
          goTo(event);
        });
        // Keeps Android from scrolling the list.
        return true;
      }}
      onResponderMove={goTo}
      onResponderRelease={() => release()}
      onResponderTerminate={() => release()}
      style={[styles.strip, { backgroundColor: colors.surface }, ring]}
    >
      {letters.map((letter) => (
        <MemoLetter key={letter} letter={letter} isCurrent={letter === value} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  strip: { width: 44, alignSelf: 'center', flexShrink: 1, borderRadius: 22, paddingVertical: 5 },
  letter: {
    flexShrink: 1,
    flexBasis: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    pointerEvents: 'none',
  },
  text: { fontSize: 15, lineHeight: 18 },
});

export { LetterStrip, type LetterStripProps };
