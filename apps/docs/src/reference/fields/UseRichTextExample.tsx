import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Group, RichTextField, useRichText, type TextBlock } from '@everykit/ui';

const UseRichTextExample: FC = () => {
  const [note, setNote] = useState<readonly TextBlock[]>([
    { spans: [{ text: 'Call the plumber' }] },
    { spans: [{ text: 'Pick up the keys' }] },
  ]);
  const editor = useRichText(note, setNote);
  const isList = editor.kind === 'bullet';

  return (
    <View style={styles.editor}>
      <RichTextField label="Note" editor={editor} hint="Select both lines to change both." />
      <Group direction="row" equal>
        <Button variant="secondary" onPress={() => editor.toggleKind('bullet')}>
          {isList ? 'Plain text' : 'Make a list'}
        </Button>
        <Button variant="secondary" disabled={!editor.canUndo} onPress={editor.undo}>
          Undo
        </Button>
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  editor: { gap: 12 },
});

export { UseRichTextExample };
