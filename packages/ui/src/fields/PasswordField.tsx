import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group, PanelRow, Text } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { Field, type FieldMessages } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { type PasswordLevel } from './password';

interface PasswordRule {
  readonly label: string;
  readonly test: (password: string) => boolean;
}

interface PasswordFieldProps extends InputProps, FieldMessages {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Ticked off below the field while people type. */
  readonly rules?: readonly PasswordRule[];
  /** Draws a bar below the field. `passwordLevel` gives a rough guess. */
  readonly strength?: PasswordLevel;
}

const HIGHEST: number = 4;
const STEPS: readonly number[] = [1, 2, 3, 4];

const PasswordField: FC<PasswordFieldProps> = ({
  label,
  rules,
  strength,
  error,
  success,
  hint,
  ...boxProps
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const [isShown, setIsShown] = useState<boolean>(false);
  const isNew = rules !== undefined || strength !== undefined;

  return (
    <View style={styles.field}>
      <Field label={label} error={error} success={success} hint={hint}>
        <Group direction="row">
          <FieldBox
            autoComplete={isNew ? 'new-password' : 'current-password'}
            {...boxProps}
            label={label}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={!isShown}
            isLeftToRight
            isWrong={error !== undefined}
            style={styles.box}
          />
          <IconButton
            icon={isShown ? 'eye-off' : 'eye'}
            label={isShown ? labels.hidePassword : labels.showPassword}
            onPress={() => setIsShown(!isShown)}
          />
        </Group>
        {rules !== undefined && (
          <PanelRow style={styles.rules}>
            {rules.map((rule) => {
              const isMet = rule.test(boxProps.value);
              const color = isMet ? 'good' : 'muted';
              return (
                <View
                  key={rule.label}
                  accessible
                  aria-label={isMet ? labels.ruleMet(rule.label) : labels.ruleMissing(rule.label)}
                  style={styles.rule}
                >
                  <Icon name={isMet ? 'check' : 'minus'} size={19} color={color} />
                  <Text
                    variant="label"
                    weight={isMet ? 'semibold' : 'regular'}
                    color={color}
                    style={styles.ruleText}
                  >
                    {rule.label}
                  </Text>
                </View>
              );
            })}
          </PanelRow>
        )}
      </Field>
      {strength !== undefined && (
        <View style={styles.strength}>
          <View
            accessible
            role="img"
            aria-label={labels.strength(strength, HIGHEST)}
            style={styles.steps}
          >
            {STEPS.map((step) => (
              <View
                key={step}
                style={[
                  styles.step,
                  { backgroundColor: step <= strength ? colors.primary : colors.tint },
                ]}
              />
            ))}
          </View>
          <Text variant="small" color="muted" role="status">
            {boxProps.value === '' ? '' : labels.passwordStrengths[strength]}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 10 },
  box: { flex: 1 },
  rules: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
    alignItems: 'flex-start',
    rowGap: 6,
    paddingVertical: 11,
  },
  rule: { flexDirection: 'row', gap: 10 },
  ruleText: { flexShrink: 1 },
  strength: { gap: 5 },
  steps: { flexDirection: 'row', gap: 2, overflow: 'hidden', borderRadius: 5 },
  step: { flex: 1, height: 9, borderRadius: 3 },
});

export { PasswordField, type PasswordFieldProps, type PasswordRule };
