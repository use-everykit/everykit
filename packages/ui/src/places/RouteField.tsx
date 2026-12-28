import { useState, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IconButton } from '../actions';
import { Group } from '../base';
import { type RadioOption } from '../choices';
import { OptionSheet } from '../fields';
import { useLabels } from '../theme';
import { RouteStop } from './RouteStop';

interface RouteFieldProps<Value extends string> {
  readonly options: readonly RadioOption<Value>[];
  /** From the start to the end, with the stops on the way between them. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
  /** Counts the start and the end too. */
  readonly max?: number;
}

/** Fills one place of the route, or makes a new one before the end. */
const withStop = <Value extends string>(
  route: readonly Value[],
  index: number | 'new',
  stop: Value,
): readonly Value[] =>
  index === 'new'
    ? [...route.slice(0, -1), stop, ...route.slice(-1)]
    : route.map((other, place) => (place === index ? stop : other));

const RouteField = <Value extends string>({
  options,
  value,
  onChange,
  max = 4,
}: RouteFieldProps<Value>): ReactElement => {
  const labels = useLabels();
  const [open, setOpen] = useState<number | 'new' | null>(null);
  const last = value.length - 1;
  const chosen = typeof open === 'number' ? value[open] : undefined;

  const nameOf = (stop: Value): string =>
    options.find((option) => option.value === stop)?.label ?? stop;
  const labelOf = (index: number): string => {
    if (index === 0) return labels.from;
    return index === last ? labels.to : labels.stopNumber(index);
  };

  return (
    <View style={styles.field}>
      <Group>
        {value.map((stop, index) => (
          <RouteStop
            key={stop}
            label={labelOf(index)}
            name={nameOf(stop)}
            isFirst={index === 0}
            isLast={index === last}
            isOpen={open === index}
            onPress={() => setOpen(index)}
          >
            {index === 0 && (
              <IconButton
                icon="swap-vertical"
                label={labels.swap}
                variant="plain"
                size="small"
                onPress={() => onChange([...value].reverse())}
                style={styles.button}
              />
            )}
            {index > 0 && index < last && (
              <IconButton
                icon="x"
                label={labels.removeItem(nameOf(stop))}
                variant="plain"
                size="small"
                onPress={() => onChange(value.filter((other) => other !== stop))}
                style={styles.button}
              />
            )}
          </RouteStop>
        ))}
      </Group>
      <Button
        variant="secondary"
        size="small"
        icon="plus"
        disabled={value.length >= max}
        onPress={() => setOpen('new')}
        style={styles.add}
      >
        {labels.addStop}
      </Button>
      {open !== null && (
        <OptionSheet
          title={open === 'new' ? labels.addStop : labelOf(open)}
          options={options.filter(
            (option) => option.value === chosen || !value.includes(option.value),
          )}
          value={chosen}
          onChange={(stop) => onChange(withStop(value, open, stop))}
          onClose={() => setOpen(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: { gap: 10 },
  button: { minWidth: 44, minHeight: 44 },
  add: { alignSelf: 'flex-start' },
});

export { RouteField, type RouteFieldProps };
