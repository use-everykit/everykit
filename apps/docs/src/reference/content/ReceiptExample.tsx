import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Checkbox, Receipt } from '@everykit/ui';

const ReceiptExample: FC = () => {
  const [isStudent, setIsStudent] = useState<boolean>(true);

  return (
    <View style={styles.order}>
      <Receipt
        lines={[
          { label: 'Two tickets, row F', amount: 58 },
          { label: 'Booking fee', amount: 3.5 },
          ...(isStudent ? [{ label: 'Student discount', amount: -11.6 }] : []),
        ]}
        total={isStudent ? 49.9 : 61.5}
        currency="EUR"
      />
      <Checkbox checked={isStudent} onChange={setIsStudent}>
        Use the student discount
      </Checkbox>
    </View>
  );
};

const styles = StyleSheet.create({
  order: { gap: 12 },
});

export { ReceiptExample };
