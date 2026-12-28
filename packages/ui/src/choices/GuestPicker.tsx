import { type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Counter } from '../actions';
import { Group, PanelRow, Text, useRoomForWords } from '../base';

interface GuestKind<Kind extends string> {
  readonly value: Kind;
  readonly label: string;
  readonly detail?: string;
  readonly min?: number;
  /** For guests with a limit of their own, such as pets. They take no place from the others. */
  readonly max?: number;
}

interface GuestPickerProps<Kind extends string> {
  readonly label: string;
  readonly options: readonly GuestKind<Kind>[];
  readonly value: Readonly<Record<Kind, number>>;
  readonly onChange: (value: Readonly<Record<Kind, number>>) => void;
  /** How many fit together. */
  readonly max: number;
  readonly hint?: string;
}

const GuestPicker = <Kind extends string>({
  label,
  options,
  value,
  onChange,
  max,
  hint,
}: GuestPickerProps<Kind>): ReactElement => {
  const words = useRoomForWords(120);
  const together = options
    .filter((kind) => kind.max === undefined)
    .reduce((sum, kind) => sum + value[kind.value], 0);

  return (
    <Group role="group" aria-label={label}>
      {options.map((kind) => (
        <PanelRow key={kind.value} style={styles.row}>
          <View style={words}>
            <Text>{kind.label}</Text>
            {kind.detail !== undefined && (
              <Text variant="small" color="muted">
                {kind.detail}
              </Text>
            )}
          </View>
          <Counter
            label={kind.label}
            value={value[kind.value]}
            min={kind.min ?? 0}
            max={kind.max ?? value[kind.value] + max - together}
            onChange={(count) => onChange({ ...value, [kind.value]: count })}
          />
        </PanelRow>
      ))}
      {hint !== undefined && (
        <PanelRow role="status" style={styles.hint}>
          <Text variant="small" style={words}>
            {hint}
          </Text>
        </PanelRow>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 68,
    flexWrap: 'wrap',
    alignContent: 'center',
    paddingEnd: 12,
    paddingVertical: 10,
  },
  hint: { minHeight: 44 },
});

export { GuestPicker, type GuestKind, type GuestPickerProps };
