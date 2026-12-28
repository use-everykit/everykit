import { type FC, type RefObject } from 'react';
import { Platform, StyleSheet, View, type HostInstance } from 'react-native';

import { Button } from '../actions';
import { ALONE, PlaceContext, Popup, Text, usePlaceStyle } from '../base';
import { useFontScale, useLabels, useTheme } from '../theme';

interface TourStep {
  /** What the step is about. It has to be on the screen when its turn comes. */
  readonly target: RefObject<HostInstance | null>;
  readonly title: string;
  readonly text: string;
}

interface TourProps {
  readonly steps: readonly TourStep[];
  /** Counted from zero. Undefined while the tour is closed. */
  readonly step: number | undefined;
  /** Gets undefined at the end, and when somebody skips the rest. */
  readonly onStepChange: (step: number | undefined) => void;
}

const USUAL_HEIGHT: number = 170;

const Bubble: FC<TourProps & Pick<TourStep, 'title' | 'text'>> = ({
  steps,
  step = 0,
  onStepChange,
  title,
  text,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();
  const isLast = step === steps.length - 1;

  return (
    <View
      role="dialog"
      aria-label={title}
      style={[styles.bubble, place, { backgroundColor: colors.primary }]}
    >
      <View aria-live="polite" style={styles.words}>
        <Text variant="heading" color="onPrimary">
          {title}
        </Text>
        <Text color="onPrimary">{text}</Text>
      </View>
      <PlaceContext value={ALONE}>
        <View style={styles.buttons}>
          <Button
            variant="accent"
            size="small"
            hasTVPreferredFocus={Platform.isTV}
            onPress={() => onStepChange(isLast ? undefined : step + 1)}
            style={[styles.button, { outlineColor: colors.onPrimary }]}
          >
            {isLast ? labels.done : labels.nextOf(step + 2, steps.length)}
          </Button>
          {!isLast && (
            <Button
              variant="primary"
              size="small"
              onPress={() => onStepChange(undefined)}
              style={[styles.button, { outlineColor: colors.onPrimary }]}
            >
              {labels.skipTour}
            </Button>
          )}
        </View>
      </PlaceContext>
    </View>
  );
};

/** Points out a few parts of a screen, one after the other. */
const Tour: FC<TourProps> = ({ steps, step, onStepChange }) => {
  const fontScale = useFontScale();
  const current = step === undefined ? undefined : steps[step];
  if (current === undefined) return null;

  return (
    <Popup
      open
      onClose={() => onStepChange(undefined)}
      anchorRef={current.target}
      height={USUAL_HEIGHT * fontScale}
      cutout
    >
      <Bubble
        steps={steps}
        step={step}
        onStepChange={onStepChange}
        title={current.title}
        text={current.text}
      />
    </Popup>
  );
};

const styles = StyleSheet.create({
  bubble: { maxWidth: 340, gap: 14, padding: 18 },
  words: { gap: 6 },
  buttons: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  button: { minHeight: 44 },
});

export { Tour, type TourProps, type TourStep };
