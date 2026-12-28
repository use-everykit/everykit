import { memo, type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Pressable, Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface RemovableTagProps {
  readonly children: string;
  readonly onRemove: (tag: string) => void;
}

const RemovableTag: FC<RemovableTagProps> = ({ children, onRemove }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <Pressable
      role="button"
      aria-label={labels.removeItem(children)}
      hitSlop={{ top: 4, bottom: 4 }}
      onPress={() => onRemove(children)}
      style={({ pressed }) => [
        styles.tag,
        { backgroundColor: colors.tint },
        pressed && styles.pressed,
      ]}
    >
      <Text variant="label" color="onTint" style={styles.label}>
        {children}
      </Text>
      <Icon name="x" size={16} color="onTint" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tag: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  label: { flexShrink: 1 },
  pressed: { opacity: 0.75 },
});

const MemoRemovableTag = memo(RemovableTag);

export { MemoRemovableTag as RemovableTag, type RemovableTagProps };
