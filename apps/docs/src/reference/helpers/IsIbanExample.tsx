import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, isIban, Text, TextField } from '@everykit/ui';

const IsIbanExample: FC = () => {
  const [account, setAccount] = useState<string>('DE89 3704 0044 0532 0130 00');
  const isRight = isIban(account);

  return (
    <View style={styles.example}>
      <TextField
        label="Paste an account number"
        value={account}
        onChange={setAccount}
        autoCapitalize="characters"
      />
      <Text color={isRight ? 'good' : 'bad'}>
        {isRight ? 'The check digits match.' : 'This is not a valid IBAN.'}
      </Text>
      <Button variant="secondary" onPress={() => setAccount('DE89 3704 0044 0532 0310 00')}>
        Swap two digits
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { IsIbanExample };
