import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchChoice, WatchFrame, WatchScreen, type Option } from '@everykit/ui';

type Drink = 'espresso' | 'cortado' | 'filter';

const DRINKS: readonly Option<Drink>[] = [
  { value: 'espresso', label: 'Espresso' },
  { value: 'cortado', label: 'Cortado' },
  { value: 'filter', label: 'Filter' },
];

const WatchChoiceExample: FC = () => {
  const [drink, setDrink] = useState<Drink>('cortado');

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchScreen title="Your usual">
          <WatchChoice label="Your usual" options={DRINKS} value={drink} onChange={setDrink} />
        </WatchScreen>
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchChoiceExample };
