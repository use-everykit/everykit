import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Checkbox } from '@everykit/ui';

const TOPPINGS: readonly string[] = ['Mushrooms', 'Olives', 'Red onion'];

const CheckboxExample: FC = () => {
  const [chosen, setChosen] = useState<readonly string[]>(['Olives']);
  const hasAll = chosen.length === TOPPINGS.length;

  const toggle = (name: string, isChecked: boolean): void =>
    setChosen(isChecked ? [...chosen, name] : chosen.filter((other) => other !== name));

  return (
    <View>
      <Checkbox
        checked={hasAll || (chosen.length > 0 ? 'mixed' : false)}
        detail="$1.50 each"
        onChange={() => setChosen(hasAll ? [] : TOPPINGS)}
      >
        All toppings
      </Checkbox>
      <View style={styles.toppings}>
        {TOPPINGS.map((name) => (
          <Checkbox
            key={name}
            checked={chosen.includes(name)}
            onChange={(isChecked) => toggle(name, isChecked)}
          >
            {name}
          </Checkbox>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  toppings: { paddingStart: 40 },
});

export { CheckboxExample };
