import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group } from '../base';

interface MatrixRowProps {
  readonly heading: ReactNode;
  /** Puts the heading above the cells, for when they do not fit next to each other. */
  readonly isStacked: boolean;
  /** One cell for each column. */
  readonly children: ReactNode;
}

const MatrixRow: FC<MatrixRowProps> = ({ heading, isStacked, children }) => {
  return (
    <View style={isStacked ? styles.stacked : styles.row}>
      <View style={!isStacked && styles.heading}>{heading}</View>
      <View style={!isStacked && styles.cells}>
        <Group direction="row" equal>
          {children}
        </Group>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stacked: { gap: 6, paddingTop: 8 },
  heading: { flex: 1 },
  cells: { flex: 2 },
});

export { MatrixRow, type MatrixRowProps };
