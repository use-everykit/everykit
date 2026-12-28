import { useRef, useState, type FC } from 'react';
import { StyleSheet, View, type TextInputInstance } from 'react-native';

import { KeyboardBar, TextField } from '@everykit/ui';

const FIELDS: readonly string[] = ['Street', 'City', 'ZIP code'];

const KeyboardBarExample: FC = () => {
  const inputs = useRef<(TextInputInstance | null)[]>([]);
  const [values, setValues] = useState<readonly string[]>(['12 Canal Street', '', '']);
  const [index, setIndex] = useState<number>(0);

  const change = (at: number, text: string): void =>
    setValues(values.map((value, other) => (other === at ? text : value)));

  return (
    <View style={styles.form}>
      {FIELDS.map((name, at) => (
        <TextField
          key={name}
          ref={(input) => {
            inputs.current[at] = input;
          }}
          label={name}
          value={values[at] ?? ''}
          onChange={(text) => change(at, text)}
          onFocus={() => setIndex(at)}
        />
      ))}
      <KeyboardBar
        fields={FIELDS}
        index={index}
        onChange={(to) => inputs.current[to]?.focus()}
        onDone={() => inputs.current[index]?.blur()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: { gap: 14 },
});

export { KeyboardBarExample };
