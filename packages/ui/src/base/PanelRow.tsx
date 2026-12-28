import { type FC } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { useTheme } from '../theme';
import { ALONE, PlaceContext, usePlaceStyle } from './place';

/** A row of a joined list that holds controls of its own. */
const PanelRow: FC<ViewProps> = ({ children, style, ...viewProps }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View {...viewProps} style={[styles.row, place, { backgroundColor: colors.surface }, style]}>
      <PlaceContext value={ALONE}>{children}</PlaceContext>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 60,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    columnGap: 12,
    rowGap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export { PanelRow };
