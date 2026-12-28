import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group } from '../base';
import { WatchText } from './WatchText';

interface WatchListProps {
  /** Above the rows, for a page with more than one list. */
  readonly title?: string;
  /** Rows, toggles and wide buttons. */
  readonly children: ReactNode;
}

/** Joins rows into one block. */
const WatchList: FC<WatchListProps> = ({ title, children }) => (
  <View style={styles.list}>
    {title !== undefined && (
      <WatchText
        variant="small"
        weight="semibold"
        color="muted"
        role="heading"
        style={styles.title}
      >
        {title}
      </WatchText>
    )}
    <Group>{children}</Group>
  </View>
);

const styles = StyleSheet.create({
  list: { gap: 6 },
  title: { textAlign: 'center' },
});

export { WatchList, type WatchListProps };
