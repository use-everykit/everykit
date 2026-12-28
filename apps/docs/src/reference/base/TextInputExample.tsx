import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, TextInput, useTheme } from '@everykit/ui';

const LONGEST = 80;

const TextInputExample: FC = () => {
  const { colors, fonts } = useTheme();
  const [note, setNote] = useState<string>('Ring twice, the bell is quiet');

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <TextInput
        aria-label="Note for the driver"
        placeholder="Note for the driver"
        placeholderTextColor={colors.muted}
        maxLength={LONGEST}
        value={note}
        onChangeText={setNote}
        style={[
          styles.input,
          { color: colors.ink, borderColor: colors.line, fontFamily: fonts?.regular },
        ]}
      />
      <Text variant="small" color="muted" style={styles.count}>
        {`${LONGEST - note.length} characters left`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { gap: 8, borderRadius: 17, padding: 16 },
  input: { minHeight: 44, borderBottomWidth: 1, fontSize: 17 },
  count: { textAlign: 'end' },
});

export { TextInputExample };
