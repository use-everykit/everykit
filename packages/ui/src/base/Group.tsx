import { Children, isValidElement, useContext, type FC, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { PART_GAP, PlaceContext, placeInGroup, type Direction } from './place';

interface GroupProps extends ViewProps {
  readonly direction?: Direction;
  /** Gives everything in a row the same width. */
  readonly equal?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  /** Each child is one part. A fragment counts as a single part. */
  readonly children: ReactNode;
}

const Group: FC<GroupProps> = ({
  direction = 'column',
  equal = false,
  style,
  children,
  ...viewProps
}) => {
  const place = useContext(PlaceContext);
  const parts = Children.toArray(children);

  return (
    <View {...viewProps} style={[styles[direction], place.equal && styles.equal, style]}>
      {parts.map((part, index) => (
        <PlaceContext
          key={isValidElement(part) ? part.key : index}
          value={placeInGroup(place, direction, index, parts.length, equal)}
        >
          {part}
        </PlaceContext>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: PART_GAP },
  column: { gap: PART_GAP },
  equal: { flex: 1 },
});

export { Group, type GroupProps };
