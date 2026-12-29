import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { BUTTON_GAP, Choice, RING_ROOM, Text } from '../base';
import { useTheme } from '../theme';

interface SwitchProps {
  readonly children: string;
  readonly value: boolean;
  readonly onChange: (value: boolean) => void;
  readonly disabled?: boolean;
}

const Switch: FC<SwitchProps> = ({ children, value, onChange, disabled = false }) => {
  const { colors } = useTheme();

  return (
    <Choice
      role="switch"
      label={children}
      checked={value}
      disabled={disabled}
      onPress={() => onChange(!value)}
      style={styles.row}
    >
      <Text style={styles.label}>{children}</Text>
      <View
        style={[
          styles.track,
          value
            ? [styles.on, { backgroundColor: colors.primary, borderColor: colors.primary }]
            : { backgroundColor: colors.canvas, borderColor: colors.line },
        ]}
      >
        <View
          style={[styles.thumb, { backgroundColor: value ? colors.onPrimary : colors.muted }]}
        />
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
  label: { flex: 1 },
  track: {
    width: 54,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    padding: 2,
    flexDirection: 'row',
  },
  on: { justifyContent: 'flex-end' },
  thumb: { width: 24, height: 24, borderRadius: 12 },
});

export { Switch, type SwitchProps };
