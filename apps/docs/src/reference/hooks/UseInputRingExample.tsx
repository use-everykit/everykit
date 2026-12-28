import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, Text, TextInput, useInputRing, useTheme } from '@everykit/ui';

const UseInputRingExample: FC = () => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [code, setCode] = useState<string>('KITE-4');
  const ring = useInputRing(isFocused);

  return (
    <View style={[styles.box, { backgroundColor: colors.surface }, ring]}>
      <Icon name="tv" color="muted" />
      <TextInput
        aria-label="Code to link this TV"
        value={code}
        onChangeText={setCode}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoCapitalize="characters"
        maxLength={9}
        style={[styles.input, { color: colors.ink }]}
      />
      <Text color="muted">{`${code.length} of 9`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    borderRadius: 17,
  },
  input: { flex: 1, minWidth: 0, minHeight: 56, fontSize: 17 },
});

export { UseInputRingExample };
