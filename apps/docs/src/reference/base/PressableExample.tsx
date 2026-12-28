import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, Pressable, Text, useTheme } from '@everykit/ui';

const PressableExample: FC = () => {
  const { colors } = useTheme();
  const [isWatered, setIsWatered] = useState<boolean>(false);

  return (
    <Pressable
      role="button"
      onPress={() => setIsWatered(!isWatered)}
      style={({ pressed }) => [
        styles.plant,
        { backgroundColor: colors.surface, borderColor: colors.line },
        pressed && styles.pressed,
      ]}
    >
      <Icon name="leaf" variant="tint" size={40} color={isWatered ? 'good' : 'muted'} />
      <View style={styles.text}>
        <Text weight="semibold">Fern in the hallway</Text>
        <Text variant="small" color="muted">
          {isWatered ? 'Watered today' : 'Needs water. Press when done.'}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  plant: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  pressed: { opacity: 0.7 },
  text: { flex: 1 },
});

export { PressableExample };
