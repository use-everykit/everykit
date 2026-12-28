import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Checkbox, SelectionHeader } from '@everykit/ui';

const RECORDINGS: readonly string[] = ['Choir practice', 'Rain on the roof', 'Interview, part 1'];

const SelectionHeaderExample: FC = () => {
  const [names, setNames] = useState<readonly string[]>(RECORDINGS);
  const [selected, setSelected] = useState<readonly string[]>(['Rain on the roof']);

  const toggle = (name: string, isChecked: boolean): void =>
    setSelected(isChecked ? [...selected, name] : selected.filter((other) => other !== name));

  const remove = (): void => {
    setNames(names.filter((name) => !selected.includes(name)));
    setSelected([]);
  };

  return (
    <View style={styles.page}>
      <SelectionHeader
        title="Recordings"
        count={selected.length}
        onClear={() => setSelected([])}
        onSelectAll={() => setSelected(names)}
        actions={[{ icon: 'trash', label: 'Delete', onPress: remove }]}
      />
      {names.map((name) => (
        <Checkbox
          key={name}
          checked={selected.includes(name)}
          onChange={(isChecked) => toggle(name, isChecked)}
        >
          {name}
        </Checkbox>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 8 },
});

export { SelectionHeaderExample };
