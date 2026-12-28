import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Notice } from '@everykit/ui';

const NoticeExample: FC = () => {
  const [isPaid, setIsPaid] = useState<boolean>(false);

  return (
    <View style={styles.page}>
      <Notice icon="info" tone="note">
        The pool is closed on March 9 for cleaning.
      </Notice>
      {isPaid ? (
        <Notice icon="check" tone="good">
          Paid. Your card works again from tomorrow.
        </Notice>
      ) : (
        <Notice icon="warn" tone="warn">
          Your membership ends in 4 days.
        </Notice>
      )}
      <Button disabled={isPaid} onPress={() => setIsPaid(true)}>
        Renew for $32
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { NoticeExample };
