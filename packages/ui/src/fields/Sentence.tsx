import { Children, isValidElement, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { FlowingText } from './FlowingText';

interface SentenceProps {
  readonly label: string;
  /** Words with `SentencePick` or `SentenceTime` between them. */
  readonly children: ReactNode;
}

/** A small form that reads as a sentence, such as "Wake me at 07:00 on weekdays". */
const Sentence: FC<SentenceProps> = ({ label, children }) => {
  const pieces = Children.toArray(children).map((child) =>
    isValidElement(child) ? child : String(child),
  );

  return (
    <View role="group" aria-label={label} style={styles.sentence}>
      <FlowingText pieces={pieces} />
    </View>
  );
};

const styles = StyleSheet.create({
  sentence: { paddingVertical: 2 },
});

export { Sentence, type SentenceProps };
