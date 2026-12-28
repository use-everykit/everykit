import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, IbanField, isIban, useToast } from '@everykit/ui';

const IbanFieldExample: FC = () => {
  const showToast = useToast();
  const [iban, setIban] = useState<string>('PT50000201231234567890154');

  return (
    <View style={styles.form}>
      <IbanField label="Account to pay out to" value={iban} onChange={setIban} />
      <Button
        disabled={!isIban(iban)}
        onPress={() => showToast('Account saved', { icon: 'check' })}
      >
        Save account
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  form: { gap: 16 },
});

export { IbanFieldExample };
