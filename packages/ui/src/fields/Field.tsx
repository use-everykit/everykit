import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Notice, Text } from '../base';

interface FieldMessages {
  /** Shown below the field, in place of the hint. */
  readonly error?: string | undefined;
  /** Shown below the field when what people typed is fine. */
  readonly success?: string | undefined;
  readonly hint?: string | undefined;
}

interface FieldProps extends FieldMessages {
  /** Shown above. The input inside needs its own `aria-label`. */
  readonly label?: string | undefined;
  /** The parts of the field. They join each other and the message below them. */
  readonly children: ReactNode;
}

const Field: FC<FieldProps> = ({ label, error, success, hint, children }) => {
  const hasMessage = error !== undefined || success !== undefined;

  return (
    <View style={styles.field}>
      {label !== undefined && (
        <Text variant="label" aria-hidden>
          {label}
        </Text>
      )}
      <Group>
        {children}
        {error !== undefined && (
          <Notice tone="bad" icon="warn">
            {error}
          </Notice>
        )}
        {error === undefined && success !== undefined && <Notice tone="good">{success}</Notice>}
      </Group>
      {!hasMessage && hint !== undefined && (
        <Text variant="small" color="muted">
          {hint}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 7 },
});

export { Field, type FieldMessages, type FieldProps };
