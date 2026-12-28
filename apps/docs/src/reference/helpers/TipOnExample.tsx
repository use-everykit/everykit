import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Facts,
  numberFormatter,
  Segments,
  Switch,
  tipOn,
  useLocale,
  type Option,
} from '@everykit/ui';

type Share = '0.05' | '0.1' | '0.15';

const SHARES: readonly Option<Share>[] = [
  { value: '0.05', label: '5%' },
  { value: '0.1', label: '10%' },
  { value: '0.15', label: '15%' },
];

const BILL: number = 47.3;

const TipOnExample: FC = () => {
  const [share, setShare] = useState<Share>('0.1');
  const [isRoundedUp, setIsRoundedUp] = useState<boolean>(true);
  const { tip, total } = tipOn(BILL, Number(share), isRoundedUp);
  const money = numberFormatter(useLocale(), { style: 'currency', currency: 'EUR' });

  return (
    <View style={styles.example}>
      <Segments label="Tip" options={SHARES} value={share} onChange={setShare} />
      <Switch value={isRoundedUp} onChange={setIsRoundedUp}>
        Round up the total
      </Switch>
      <Facts
        items={[
          { term: 'Bill', detail: money.format(BILL) },
          { term: 'Tip', detail: money.format(tip) },
          { term: 'Total', detail: money.format(total) },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { TipOnExample };
