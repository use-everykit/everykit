import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { initials, Text, TextField, useTheme } from '@everykit/ui';

const InitialsExample: FC = () => {
  const { colors } = useTheme();
  const [name, setName] = useState<string>('Ingrid van der Berg');

  return (
    <View style={styles.example}>
      <View style={[styles.stamp, { borderColor: colors.primary }]}>
        <Text variant="title" color="primary">
          {initials(name)}
        </Text>
      </View>
      <TextField label="Name on the towel" value={name} onChange={setName} />
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 16 },
  stamp: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 14,
  },
});

export { InitialsExample };
