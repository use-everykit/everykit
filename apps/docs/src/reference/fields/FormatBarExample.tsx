import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormatBar, RichTextField, useRichText, type TextBlock } from '@everykit/ui';

const FormatBarExample: FC = () => {
  const [recipe, setRecipe] = useState<readonly TextBlock[]>([
    { kind: 'number', spans: [{ text: 'Toast the oats' }] },
    { kind: 'number', spans: [{ text: 'Stir in the ' }, { text: 'honey', marks: ['italic'] }] },
  ]);
  const editor = useRichText(recipe, setRecipe);

  return (
    <View style={styles.editor}>
      <FormatBar editor={editor} items={['bold', 'italic', 'underline', 'number', 'undo']} />
      <RichTextField label="Steps" editor={editor} />
    </View>
  );
};

const styles = StyleSheet.create({
  editor: { gap: 12 },
});

export { FormatBarExample };
