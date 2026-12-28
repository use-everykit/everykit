import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { ALONE, PlaceContext, Text, usePlaceStyle, useRoomForWords } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface LoadFailedProps {
  /** Which part did not load. */
  readonly children: string;
  readonly onRetry: () => void;
}

/** One row of a list that did not load, while the others did. */
const LoadFailed: FC<LoadFailedProps> = ({ children, onRetry }) => {
  const words = useRoomForWords(130, 31);
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View role="alert" style={[styles.row, place, { borderColor: colors.line }]}>
      <PlaceContext value={ALONE}>
        <View style={[styles.message, words]}>
          <Icon name="warn" size={19} />
          <Text style={styles.text}>{children}</Text>
        </View>
        <Button size="small" variant="secondary" onPress={onRetry}>
          {labels.loadAgain}
        </Button>
      </PlaceContext>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    borderWidth: 2,
    borderStyle: 'dashed',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  message: { flexDirection: 'row', gap: 12 },
  text: { flex: 1 },
});

export { LoadFailed, type LoadFailedProps };
