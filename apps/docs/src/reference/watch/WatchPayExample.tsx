import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchMessage, WatchPay } from '@everykit/ui';

const WatchPayExample: FC = () => {
  const [isPaid, setIsPaid] = useState<boolean>(false);

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchPay
          payee="Corner Bakery"
          amount={8.6}
          currency="EUR"
          method="Card 5520"
          onPay={() => setIsPaid(true)}
        />
        <WatchMessage
          open={isPaid}
          variant="done"
          title="Paid"
          detail="Corner Bakery"
          onClose={() => setIsPaid(false)}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchPayExample };
