import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { BUTTON_GAP, CheckMark, Choice, RING_ROOM, Text } from '../base';

interface CheckboxProps {
  readonly children: string;
  readonly detail?: string;
  /** `mixed` is for a box that stands for several others, of which only some are checked. */
  readonly checked: boolean | 'mixed';
  readonly onChange: (checked: boolean) => void;
  readonly disabled?: boolean;
}

const Checkbox: FC<CheckboxProps> = ({ children, detail, checked, onChange, disabled = false }) => {
  return (
    <Choice
      role="checkbox"
      label={detail === undefined ? children : `${children}, ${detail}`}
      checked={checked}
      disabled={disabled}
      onPress={() => onChange(checked !== true)}
      style={styles.row}
    >
      <CheckMark checked={checked} />
      <View style={styles.text}>
        <Text>{children}</Text>
        {detail !== undefined && (
          <Text variant="small" color="muted">
            {detail}
          </Text>
        )}
      </View>
    </Choice>
  );
};

const styles = StyleSheet.create({
  row: {
    ...RING_ROOM,
    marginVertical: BUTTON_GAP / 2,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  text: { flexShrink: 1 },
});

export { Checkbox, type CheckboxProps };
