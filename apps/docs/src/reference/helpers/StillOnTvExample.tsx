import { useState, type FC } from 'react';
import { Pressable as NativePressable, StyleSheet, View } from 'react-native';

import { stillOnTv, Text, useTheme } from '@everykit/ui';

const SIZES: readonly string[] = ['Small', 'Medium', 'Large'];

const StillOnTvExample: FC = () => {
  const { colors } = useTheme();
  const [size, setSize] = useState<string>('Medium');
  const [focused, setFocused] = useState<string>('');

  return (
    <View role="radiogroup" aria-label="Size of the pizza" style={styles.sizes}>
      {SIZES.map((name) => (
        <NativePressable
          key={name}
          {...stillOnTv}
          role="radio"
          aria-checked={name === size}
          onPress={() => setSize(name)}
          onFocus={() => setFocused(name)}
          onBlur={() => setFocused('')}
          style={[
            styles.size,
            { backgroundColor: name === size ? colors.tint : colors.surface },
            { borderColor: name === focused ? colors.ink : 'transparent' },
          ]}
        >
          <Text weight={name === size ? 'semibold' : 'regular'}>{name}</Text>
        </NativePressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  sizes: { flexDirection: 'row', gap: 10 },
  size: { flex: 1, padding: 16, alignItems: 'center', borderWidth: 2, borderRadius: 14 },
});

export { StillOnTvExample };
