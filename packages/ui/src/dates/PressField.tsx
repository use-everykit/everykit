import { type FC, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { Pressable, Text, usePlaceStyle } from '../base';
import { Field, type FieldMessages } from '../fields';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface PickerFieldProps extends Omit<FieldMessages, 'success'> {
  readonly label: string;
  readonly disabled?: boolean;
}

interface PressFieldProps extends PickerFieldProps {
  readonly icon: IconName;
  /** What was picked, or undefined to show the placeholder. */
  readonly text: string | undefined;
  readonly placeholder: string;
  readonly onPress: () => void;
  /** The sheet to pick from. */
  readonly children: ReactNode;
}

type BoxProps = Omit<PressFieldProps, 'hint' | 'children'>;

const Box: FC<BoxProps> = ({
  label,
  icon,
  text,
  placeholder,
  error,
  disabled = false,
  onPress,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const isWrong = error !== undefined;

  return (
    <Pressable
      role="button"
      aria-label={`${label}, ${text ?? placeholder}`}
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
      ]}
    >
      <Icon name={icon} color="muted" />
      <Text color={text === undefined ? 'muted' : 'ink'} style={styles.text}>
        {text ?? placeholder}
      </Text>
    </Pressable>
  );
};

/** Looks like a text field and opens something to pick from. */
const PressField: FC<PressFieldProps> = ({ hint, children, ...boxProps }) => {
  return (
    <>
      <Field label={boxProps.label} error={boxProps.error} hint={hint}>
        <Box {...boxProps} />
      </Field>
      {children}
    </>
  );
};

const styles = StyleSheet.create({
  box: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  text: { flex: 1 },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.55 },
});

export { PressField, type PickerFieldProps, type PressFieldProps };
