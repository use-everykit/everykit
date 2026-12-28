import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, PanelRow, Text, toggled } from '../base';
import { useLabels, useTheme, type Labels } from '../theme';
import { Checkbox } from './Checkbox';

interface ConsentPart<Value extends string> {
  readonly value: Value;
  readonly label: string;
  readonly detail?: string;
  /** Nothing works without it, so it cannot be turned off. */
  readonly required?: boolean;
}

interface ConsentProps<Value extends string> {
  readonly label: string;
  readonly parts: readonly ConsentPart<Value>[];
  /** What is allowed. The required parts count without being in it. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  readonly onSubmit: () => void;
  /** Below the button, such as where to change it later. */
  readonly hint?: string;
}

const submitText = (labels: Labels, allowed: number, required: number, all: number): string => {
  if (allowed === all) return labels.allowAll;
  return allowed === required ? labels.allowNeeded : labels.allowSelected(allowed);
};

const Consent = <Value extends string>({
  label,
  parts,
  value,
  onChange,
  onSubmit,
  hint,
}: ConsentProps<Value>): ReactElement => {
  const { colors } = useTheme();
  const labels = useLabels();
  const optional = parts.filter(({ required }) => required !== true);
  const chosen = optional.filter((part) => value.includes(part.value)).length;
  const isAll = chosen === optional.length;
  const required = parts.length - optional.length;

  return (
    <Group role="group" aria-label={label}>
      <PanelRow style={{ backgroundColor: colors.tint }}>
        <View style={styles.part}>
          <Checkbox
            checked={isAll || (chosen > 0 ? 'mixed' : false)}
            onChange={() => onChange(isAll ? [] : optional.map((part) => part.value))}
          >
            {labels.all}
          </Checkbox>
        </View>
      </PanelRow>
      {parts.map((part) => (
        <PanelRow key={part.value}>
          <View style={styles.part}>
            <Checkbox
              checked={part.required === true || value.includes(part.value)}
              disabled={part.required === true}
              onChange={() => onChange(toggled(value, part.value))}
              {...(part.detail !== undefined && { detail: part.detail })}
            >
              {part.label}
            </Checkbox>
          </View>
        </PanelRow>
      ))}
      <Button onPress={onSubmit}>
        {submitText(labels, chosen + required, required, parts.length)}
      </Button>
      {hint !== undefined && (
        <PanelRow style={styles.hint}>
          <Text variant="small" style={styles.part}>
            {hint}
          </Text>
        </PanelRow>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  part: { flex: 1 },
  hint: { minHeight: 44 },
});

export { Consent, type ConsentPart, type ConsentProps };
