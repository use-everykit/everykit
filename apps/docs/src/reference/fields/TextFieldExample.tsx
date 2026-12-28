import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { TextField } from '@everykit/ui';

const EMAIL: RegExp = /^\S+@\S+\.\S+$/;

const TextFieldExample: FC = () => {
  const [email, setEmail] = useState<string>('marta.nunes@');
  const [note, setNote] = useState<string>('');

  return (
    <View style={styles.form}>
      <TextField
        label="Email"
        icon="mail"
        value={email}
        onChange={setEmail}
        keyboardType="email-address"
        autoComplete="email"
        autoCapitalize="none"
        error={EMAIL.test(email) ? undefined : 'Enter a full address, such as name@example.com.'}
      />
      <TextField
        label="Note for the driver"
        value={note}
        onChange={setNote}
        placeholder="Gate code, floor, a neighbor"
        lines={3}
        maxLength={120}
        hint={`${note.length} of 120 characters`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: { gap: 20 },
});

export { TextFieldExample };
