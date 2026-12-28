import { useEffect, useRef, useState, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Pressable, Text, toneColors, usePlaceStyle, type Tone } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface HoldButtonProps {
  readonly children: string;
  readonly icon?: IconName;
  readonly tone?: Tone;
  /** How long it takes. */
  readonly seconds?: number;
  readonly disabled?: boolean;
  readonly onHold: () => void;
}

const TICK: number = 100;
const TIME_TO_CONFIRM: number = 5000;

/**
 * Does something only after a long press, so that nobody does it by accident. The enter key and the
 * space bar can be held too. A screen reader cannot hold, so there it takes a second press.
 */
const HoldButton: FC<HoldButtonProps> = ({
  children,
  icon,
  tone = 'bad',
  seconds = 1.5,
  disabled = false,
  onHold,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const isTouched = useRef<boolean>(false);
  const [share, setShare] = useState<number>(0);
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const { background, foreground } = toneColors[tone];
  const text = share > 0 ? labels.keepHolding : isAsking ? labels.pressAgain : children;

  const stop = (): void => {
    clearInterval(timer.current);
    setShare(0);
  };

  const start = (): void => {
    let held = 0;
    isTouched.current = true;
    setIsAsking(false);
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      held += TICK;
      if (held < seconds * 1000) {
        setShare(held / (seconds * 1000));
        return;
      }
      stop();
      onHold();
    }, TICK);
  };

  const pressWithoutTouch = (): void => {
    setIsAsking(!isAsking);
    if (isAsking) onHold();
  };

  useEffect(() => (): void => clearInterval(timer.current), []);

  useEffect((): (() => void) | undefined => {
    if (!isAsking) return undefined;
    const patience = setTimeout(() => setIsAsking(false), TIME_TO_CONFIRM);
    return (): void => clearTimeout(patience);
  }, [isAsking]);

  return (
    <Pressable
      role="button"
      aria-label={text}
      aria-live="polite"
      aria-disabled={disabled}
      disabled={disabled}
      onPressIn={start}
      onPressOut={stop}
      onPress={() => {
        // On the web, a screen reader clicks without touching first.
        if (Platform.OS === 'web' && !isTouched.current) pressWithoutTouch();
        isTouched.current = false;
      }}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={pressWithoutTouch}
      style={[
        styles.button,
        place,
        { backgroundColor: colors[background] },
        disabled && styles.disabled,
      ]}
    >
      <View
        style={[styles.fill, { width: `${share * 100}%`, backgroundColor: colors[foreground] }]}
      />
      {icon !== undefined && <Icon name={icon} size={19} />}
      <Text weight="semibold" style={styles.label}>
        {text}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    overflow: 'hidden',
    paddingHorizontal: 20,
    paddingVertical: 10,
    userSelect: 'none',
  },
  fill: { position: 'absolute', zIndex: -1, start: 0, top: 0, bottom: 0, opacity: 0.28 },
  label: { flexShrink: 1, textAlign: 'center' },
  disabled: { opacity: 0.45 },
});

export { HoldButton, type HoldButtonProps };
