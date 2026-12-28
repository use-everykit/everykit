import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, PanelRow, Text, toggled } from '../base';
import { Switch, type ConsentPart } from '../choices';
import { Card } from '../content';
import { useLabels } from '../theme';

interface DataChoicesProps<Value extends string> {
  readonly title: string;
  readonly text: string;
  readonly parts: readonly ConsentPart<Value>[];
  /** What may be kept. The required parts count without being in it. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  readonly onSave: () => void;
}

/** A page of settings about data. `Consent` is the shorter one, to ask once. */
const DataChoices = <Value extends string>({
  title,
  text,
  parts,
  value,
  onChange,
  onSave,
}: DataChoicesProps<Value>): ReactElement => {
  const labels = useLabels();
  const optional = parts.filter(({ required }) => required !== true);

  return (
    <Group role="group" aria-label={title}>
      <Card>
        <Text variant="heading">{title}</Text>
        <Text>{text}</Text>
      </Card>
      {parts.map(({ value: part, label, detail, required = false }) => (
        <PanelRow key={part}>
          <View style={styles.part}>
            <Switch
              value={required || value.includes(part)}
              disabled={required}
              onChange={() => onChange(toggled(value, part))}
            >
              {label}
            </Switch>
            {detail !== undefined && (
              <Text variant="small" color="muted">
                {detail}
              </Text>
            )}
          </View>
        </PanelRow>
      ))}
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => onChange([])}>
          {labels.onlyNeeded}
        </Button>
        <Button variant="secondary" onPress={() => onChange(optional.map((part) => part.value))}>
          {labels.allOfIt}
        </Button>
      </Group>
      <Button onPress={onSave}>{labels.saveChoice}</Button>
    </Group>
  );
};

const styles = StyleSheet.create({
  part: { flex: 1, gap: 6 },
});

export { DataChoices, type DataChoicesProps };
