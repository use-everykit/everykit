import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Field } from './Field';
import { FieldBox, type InputProps } from './FieldBox';

interface UsernameFieldProps extends InputProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** What the app found out about this name. */
  readonly status?: 'checking' | 'free' | 'taken' | undefined;
  /** Free names that are close, offered when this one is taken. */
  readonly suggestions?: readonly string[];
  readonly hint?: string;
}

const readName = (typed: string): string => typed.toLowerCase().replace(/[^\p{L}\p{M}\d_.]/gu, '');

const UsernameField: FC<UsernameFieldProps> = ({
  label,
  value,
  onChange,
  status,
  suggestions = [],
  hint,
  ...inputProps
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const isTaken = status === 'taken';

  return (
    <View style={styles.field}>
      <Field
        label={label}
        error={isTaken ? labels.usernameTaken(value) : undefined}
        success={status === 'free' ? labels.usernameFree(value) : undefined}
        hint={status === 'checking' ? labels.checking : hint}
      >
        <FieldBox
          autoComplete="username-new"
          {...inputProps}
          label={label}
          value={value}
          onChange={(typed) => onChange(readName(typed))}
          icon="at"
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          isWrong={isTaken}
          trailing={status === 'free' && <Icon name="check" color="good" />}
        />
      </Field>
      {isTaken && suggestions.length > 0 && (
        <View style={styles.suggestions}>
          {suggestions.map((name) => (
            <Pressable
              key={name}
              role="button"
              onPress={() => onChange(name)}
              style={({ pressed }) => [
                styles.suggestion,
                { backgroundColor: colors.surface },
                pressed && styles.pressed,
              ]}
            >
              <Text variant="label" weight="regular">
                {name}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 10 },
  suggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  suggestion: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  pressed: { opacity: 0.75 },
});

export { UsernameField, type UsernameFieldProps };
