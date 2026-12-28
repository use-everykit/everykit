import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, type IconAction } from '../actions';
import { gapForRing, Text, useInsets } from '../base';
import { useLabels, useTheme } from '../theme';

interface SelectionHeaderProps {
  /** Shows while nothing is selected. */
  readonly title: string;
  readonly count: number;
  readonly onClear: () => void;
  readonly onSelectAll: () => void;
  readonly actions: readonly IconAction[];
}

/** The title of a list, until something in the list is selected. */
const SelectionHeader: FC<SelectionHeaderProps> = ({
  title,
  count,
  onClear,
  onSelectAll,
  actions,
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const { top } = useInsets();
  const isSelecting = count > 0;

  const buttons: readonly IconAction[] = [
    { icon: 'check-all', label: labels.selectAll, onPress: onSelectAll },
    ...actions,
  ];

  return (
    <View role="banner" style={{ paddingTop: top }}>
      <View
        style={[
          styles.bar,
          { borderRadius: corners.outer },
          isSelecting && { backgroundColor: colors.primary },
        ]}
      >
        {isSelecting && (
          <IconButton
            icon="x"
            label={labels.stopSelecting}
            variant="primary"
            size="small"
            onPress={onClear}
            style={[styles.button, { outlineColor: colors.onPrimary }]}
          />
        )}
        <Text
          variant="heading"
          aria-live="polite"
          color={isSelecting ? 'onPrimary' : 'ink'}
          style={styles.title}
        >
          {isSelecting ? labels.selectedCount(count) : title}
        </Text>
        {isSelecting &&
          buttons.map((button) => (
            <IconButton
              {...button}
              key={button.label}
              variant="primary"
              size="small"
              style={[styles.button, { outlineColor: colors.onPrimary }]}
            />
          ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    minHeight: 60,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    gap: gapForRing(4),
    padding: 6,
  },
  button: { minWidth: 44, minHeight: 44 },
  title: { flexGrow: 1, flexShrink: 1, flexBasis: 77, paddingHorizontal: 8 },
});

export { SelectionHeader, type SelectionHeaderProps };
