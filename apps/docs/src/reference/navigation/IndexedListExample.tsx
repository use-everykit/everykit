import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IndexedList, ListItem, Text } from '@everykit/ui';

interface Contact {
  readonly name: string;
  readonly town: string;
}

const CONTACTS: readonly Contact[] = [
  { name: 'Adaeze Obi', town: 'Leeds' },
  { name: 'Anton Weiss', town: 'Graz' },
  { name: 'Bruna Alves', town: 'Porto' },
  { name: 'Dilan Kaya', town: 'Izmir' },
  { name: 'Elin Berg', town: 'Bergen' },
  { name: 'Emil Novak', town: 'Brno' },
  { name: 'Hana Sato', town: 'Kobe' },
  { name: 'Marta Ricci', town: 'Turin' },
  { name: 'Noor Haddad', town: 'Amman' },
  { name: 'Tomas Vega', town: 'Bilbao' },
];

const IndexedListExample: FC = () => {
  const [chosen, setChosen] = useState<string>();

  return (
    <View style={styles.contacts}>
      <Text color="muted">
        {chosen === undefined ? 'Who do you want to call?' : `Calling ${chosen}`}
      </Text>
      <IndexedList
        data={CONTACTS}
        keyOf={({ name }) => name}
        nameOf={({ name }) => name}
        renderItem={({ name, town }) => (
          <ListItem title={name} detail={town} onPress={() => setChosen(name)} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  contacts: { gap: 8, height: 400 },
});

export { IndexedListExample };
