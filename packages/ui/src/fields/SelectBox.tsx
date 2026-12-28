import { type FC } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Pressable, Text, usePlaceStyle } from '../base';
import { Icon } from '../icons';
import { useTheme } from '../theme';

interface SelectBoxProps {
  readonly label: string;
  /** What is chosen now. */
  readonly text: string | undefined;
  readonly placeholder?: string | undefined;
  readonly hasCaption?: boolean;
  readonly isOpen: boolean;
  readonly isWrong?: boolean;
  readonly disabled?: boolean;
  readonly onPress: () => void;
  readonly style?: StyleProp<ViewStyle>;
}

/** Looks like a field and opens a list. */
const SelectBox: FC<SelectBoxProps> = ({
  label,
  text,
  placeholder = '',
  hasCaption = false,
  isOpen,
  isWrong = false,
  disabled = false,
  onPress,
  style,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      aria-label={text === undefined ? label : `${label}, ${text}`}
      aria-expanded={isOpen}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.box,
        place,
        {
          backgroundColor: colors.surface,
          borderColor: isWrong ? colors.bad : colors.line,
          borderWidth: isWrong ? 2.5 : 1.5,
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.text}>
        {hasCaption && (
          <Text variant="small" color="muted">
            {label}
          </Text>
        )}
        <Text color={text === undefined ? 'muted' : 'ink'}>{text ?? placeholder}</Text>
      </View>
      <Icon name="down" size={19} color="muted" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  box: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14.5,
    paddingVertical: 7,
  },
  text: { flexGrow: 1, flexShrink: 1 },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.55 },
});

export { SelectBox, type SelectBoxProps };
