import { type FC, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { gapForRing, Pressable, Text, usePlaceStyle } from '../base';
import { useTheme } from '../theme';

interface RouteStopProps {
  /** Such as "From" or "Stop 1". */
  readonly label: string;
  readonly name: string;
  readonly isFirst: boolean;
  readonly isLast: boolean;
  readonly isOpen: boolean;
  readonly onPress: () => void;
  /** The button at the end of the row. */
  readonly children?: ReactNode;
}

const RouteStop: FC<RouteStopProps> = ({
  label,
  name,
  isFirst,
  isLast,
  isOpen,
  onPress,
  children,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const line = { backgroundColor: colors.primary };

  return (
    <View style={[styles.stop, place, { backgroundColor: colors.surface }]}>
      <View style={styles.rail}>
        <View style={[styles.line, !isFirst && line]} />
        <View
          style={[styles.mark, { borderColor: colors.primary }, isLast && [styles.goal, line]]}
        />
        <View style={[styles.line, !isLast && line]} />
      </View>
      <Pressable
        role="button"
        aria-label={`${label}, ${name}`}
        aria-expanded={isOpen}
        onPress={onPress}
        style={({ pressed }) => [styles.name, pressed && styles.pressed]}
      >
        <Text weight="semibold">{name}</Text>
      </Pressable>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  stop: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingStart: 10,
    paddingEnd: 8,
  },
  rail: { width: 34, alignSelf: 'stretch', alignItems: 'center' },
  line: { width: 5, flex: 1, borderRadius: 2 },
  mark: { width: 16, height: 16, borderWidth: 4, borderRadius: 8 },
  goal: { borderRadius: 5 },
  name: {
    flex: 1,
    minHeight: 52,
    alignItems: 'flex-start',
    justifyContent: 'center',
    // On a TV it keeps the ring off the marks.
    marginStart: Platform.isTV ? -2 : -6,
    marginEnd: gapForRing(0),
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pressed: { opacity: 0.75 },
});

export { RouteStop, type RouteStopProps };
