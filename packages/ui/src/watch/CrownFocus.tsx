import { useEffect, useReducer, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

type TakeFocus = () => void;

/** Native stacks keep the focus out of the page below until it has slid into view. */
const SETTLED: number = 500;

/** For every page that is open, the one on top last. */
const pages: TakeFocus[] = [];

const enter = (takeFocus: TakeFocus): (() => void) => {
  pages.push(takeFocus);
  return () => {
    pages.splice(pages.indexOf(takeFocus), 1);
    setTimeout(() => pages.at(-1)?.(), SETTLED);
  };
};

/**
 * Lets the crown turn the scroll view around it.
 *
 * Android sends the turns to the view with the focus, and from there to the views around it. A
 * ScrollView of React Native cannot take the focus on a touch screen, but a view that starts with
 * `hasTVPreferredFocus` does. Nothing gives it back when the page on top closes, so the one below
 * then starts a new view.
 */
const CrownFocus: FC = () => {
  const [turn, takeFocus] = useReducer<number, []>((count) => count + 1, 0);

  useEffect(() => enter(takeFocus), []);

  return (
    <View
      key={turn}
      hasTVPreferredFocus
      collapsable={false}
      importantForAccessibility="no-hide-descendants"
      style={styles.focus}
    />
  );
};

const styles = StyleSheet.create({
  // A view without a size gets no turns.
  focus: { position: 'absolute', width: 1, height: 1 },
});

export { CrownFocus };
