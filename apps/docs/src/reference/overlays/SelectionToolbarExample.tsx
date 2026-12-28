import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { SelectionToolbar, Text, useTheme, type IconOption } from '@everykit/ui';

type Mark = 'bold' | 'italic' | 'underline';

const TOOLS: readonly IconOption<Mark>[] = [
  { value: 'bold', label: 'Bold', icon: 'bold' },
  { value: 'italic', label: 'Italic', icon: 'italic' },
  { value: 'underline', label: 'Underline', icon: 'underline' },
];

const SelectionToolbarExample: FC = () => {
  const { colors } = useTheme();
  const [marks, setMarks] = useState<readonly Mark[]>(['bold']);

  return (
    <View style={styles.page}>
      <SelectionToolbar label="Text style" tools={TOOLS} value={marks} onChange={setMarks} />
      <Text>
        The ferry leaves at{' '}
        <Text
          weight={marks.includes('bold') ? 'semibold' : 'regular'}
          color="onTint"
          style={[
            { backgroundColor: colors.tint },
            marks.includes('italic') && styles.italic,
            marks.includes('underline') && styles.underline,
          ]}
        >
          ten past six
        </Text>
        , so be at the pier by six.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  page: { alignItems: 'center', gap: 10 },
  italic: { fontStyle: 'italic' },
  underline: { textDecorationLine: 'underline' },
});

export { SelectionToolbarExample };
