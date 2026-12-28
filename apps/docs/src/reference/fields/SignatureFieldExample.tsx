import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, SignatureField, useToast, type Stroke } from '@everykit/ui';

const SignatureFieldExample: FC = () => {
  const showToast = useToast();
  const [strokes, setStrokes] = useState<readonly Stroke[]>([]);
  const [name, setName] = useState<string>('');
  const isSigned = strokes.length > 0 || name.trim() !== '';

  return (
    <View style={styles.form}>
      <SignatureField
        label="Sign for the parcel"
        value={strokes}
        onChange={setStrokes}
        typedName={name}
        onTypedNameChange={setName}
      />
      <Button
        disabled={!isSigned}
        onPress={() => showToast('Delivery confirmed', { icon: 'check' })}
      >
        Confirm delivery
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  form: { gap: 16 },
});

export { SignatureFieldExample };
