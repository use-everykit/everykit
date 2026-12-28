import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, IconButton, inputReach, TextInput, useTheme } from '@everykit/ui';

const InputReachExample: FC = () => {
  const { colors } = useTheme();
  const [title, setTitle] = useState<string>('Sunday soup');

  return (
    <View style={[styles.box, { backgroundColor: colors.surface }]}>
      <Icon name="pen" color="muted" />
      <TextInput
        {...inputReach}
        aria-label="Title of the recipe"
        value={title}
        onChangeText={setTitle}
        placeholder="Title of the recipe"
        placeholderTextColor={colors.muted}
        style={[styles.input, { color: colors.ink }]}
      />
      {title !== '' && (
        <IconButton
          icon="x"
          label="Clear the title"
          size="small"
          variant="plain"
          onPress={() => setTitle('')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 16,
    paddingEnd: 8,
    borderRadius: 17,
  },
  input: { flex: 1, minWidth: 0, padding: 0, fontSize: 17 },
});

export { InputReachExample };
