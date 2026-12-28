import { useState, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, Text, useSwipe } from '../base';
import { useLabels } from '../theme';
import { PageDots } from './PageDots';

interface Slide {
  readonly title: string;
  readonly text: string;
  readonly picture: ReactNode;
}

interface WelcomeSlidesProps {
  readonly slides: readonly Slide[];
  /** On the button of the last slide, such as "Start walking". */
  readonly doneLabel: string;
  readonly onDone: () => void;
  readonly onSkip: () => void;
}

const WelcomeSlides: FC<WelcomeSlidesProps> = ({ slides, doneLabel, onDone, onSkip }) => {
  const labels = useLabels();
  const [at, setAt] = useState<number>(0);
  const slide = slides[at];
  const isFirst = at === 0;
  const isLast = at === slides.length - 1;

  const swipe = useSwipe(
    (direction) =>
      setAt(direction === 'start' ? Math.min(slides.length - 1, at + 1) : Math.max(0, at - 1)),
    { start: !isLast, end: !isFirst },
  );

  return (
    <View {...swipe} style={styles.welcome}>
      <View style={styles.picture}>{slide?.picture}</View>
      <View aria-live="polite" style={styles.text}>
        <Text variant="title">{slide?.title}</Text>
        <Text>{slide?.text}</Text>
      </View>
      <PageDots count={slides.length} page={at + 1} />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => (isFirst ? onSkip() : setAt(at - 1))}>
          {isFirst ? labels.skip : labels.back}
        </Button>
        <Button onPress={() => (isLast ? onDone() : setAt(at + 1))}>
          {isLast ? doneLabel : labels.next}
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  // A mouse would select the text in place of swiping.
  welcome: { gap: 14, userSelect: 'none' },
  picture: { borderRadius: 28, overflow: 'hidden' },
  // As high as the longest slide usually is, so that the buttons stay where they are.
  text: { minHeight: 118, gap: 6 },
});

export { WelcomeSlides, type Slide, type WelcomeSlidesProps };
