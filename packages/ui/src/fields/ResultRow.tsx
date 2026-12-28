import { type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { ALONE, PlaceContext, Pressable, usePlaceStyle } from '../base';
import { useTheme } from '../theme';

interface ResultRowProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly children: ReactNode;
}

/** One of the things a field offers below it. */
const ResultRow: FC<ResultRowProps> = ({ label, onPress, children }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        place,
        { backgroundColor: colors.surface },
        pressed && styles.pressed,
      ]}
    >
      <PlaceContext value={ALONE}>{children}</PlaceContext>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    columnGap: 13,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  pressed: { opacity: 0.75 },
});

export { ResultRow, type ResultRowProps };
